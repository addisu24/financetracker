require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

/* ================= MIDDLEWARE ================= */

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* ================= DATABASE ================= */

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

/* ================= JWT MIDDLEWARE ================= */

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

/* ================= FILE UPLOAD ================= */

const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

/* =====================================================
                        AUTH
===================================================== */

/* REGISTER */
app.post("/api/auth/register", async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      security_question,
      security_answer,
    } = req.body;

    const [existing] = await db.query(
      "SELECT id FROM users WHERE email=?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const hashedAnswer = await bcrypt.hash(
      security_answer.toLowerCase(),
      10
    );

    await db.query(
      "INSERT INTO users (full_name,email,password,security_question,security_answer) VALUES (?,?,?,?,?)",
      [
        full_name,
        email,
        hashedPassword,
        security_question,
        hashedAnswer,
      ]
    );

    res.json({ message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* LOGIN */
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (!rows.length) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = rows[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* FORGOT PASSWORD */
app.post("/api/auth/forgot-password", async (req, res) => {
  try {
    const { email, security_answer, new_password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (!rows.length) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = rows[0];

    const match = await bcrypt.compare(
      security_answer.toLowerCase(),
      user.security_answer
    );

    if (!match) {
      return res.status(400).json({ message: "Wrong security answer" });
    }

    const hashedPassword = await bcrypt.hash(new_password, 10);

    await db.query(
      "UPDATE users SET password=? WHERE email=?",
      [hashedPassword, email]
    );

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
                    TRANSACTIONS
===================================================== */

/* CREATE */
app.post("/api/transactions", authMiddleware, async (req, res) => {
  const { amount, type, category, description, date } = req.body;

  await db.query(
    "INSERT INTO transactions (user_id,amount,type,category,description,date) VALUES (?,?,?,?,?,?)",
    [req.user.id, amount, type, category, description, date]
  );

  res.json({ message: "Transaction created" });
});

/* GET ALL */
app.get("/api/transactions", authMiddleware, async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM transactions WHERE user_id=? ORDER BY date DESC",
    [req.user.id]
  );

  res.json(rows);
});

/* UPDATE */
app.put("/api/transactions/:id", authMiddleware, async (req, res) => {
  const { amount, type, category, description, date } = req.body;

  await db.query(
    "UPDATE transactions SET amount=?,type=?,category=?,description=?,date=? WHERE id=? AND user_id=?",
    [
      amount,
      type,
      category,
      description,
      date,
      req.params.id,
      req.user.id,
    ]
  );

  res.json({ message: "Updated successfully" });
});

/* DELETE */
app.delete("/api/transactions/:id", authMiddleware, async (req, res) => {
  await db.query(
    "DELETE FROM transactions WHERE id=? AND user_id=?",
    [req.params.id, req.user.id]
  );

  res.json({ message: "Deleted successfully" });
});

/* =====================================================
                        PROFILE
===================================================== */

/* GET PROFILE */
app.get("/api/profile", authMiddleware, async (req, res) => {
  const [rows] = await db.query(
    "SELECT id,full_name,email,profile_picture FROM users WHERE id=?",
    [req.user.id]
  );

  res.json(rows[0]);
});

/* CHANGE PASSWORD */
app.post("/api/profile/change-password", authMiddleware, async (req, res) => {
  const { old_password, new_password } = req.body;

  const [rows] = await db.query(
    "SELECT * FROM users WHERE id=?",
    [req.user.id]
  );

  const user = rows[0];

  const match = await bcrypt.compare(old_password, user.password);

  if (!match) {
    return res.status(400).json({ message: "Old password incorrect" });
  }

  const hashed = await bcrypt.hash(new_password, 10);

  await db.query(
    "UPDATE users SET password=? WHERE id=?",
    [hashed, req.user.id]
  );

  res.json({ message: "Password changed successfully" });
});

/* UPLOAD PROFILE PICTURE */
app.post(
  "/api/profile/picture",
  authMiddleware,
  upload.single("picture"),
  async (req, res) => {
    await db.query(
      "UPDATE users SET profile_picture=? WHERE id=?",
      [req.file.filename, req.user.id]
    );

    res.json({ message: "Profile picture updated" });
  }
);

/* ================= START SERVER ================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});