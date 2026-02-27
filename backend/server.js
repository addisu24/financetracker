const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // your mysql password
  database: "financetracker"
});

db.connect(err => {
  if (err) {
    console.error("MySQL Connection Error:", err);
    return;
  }
  console.log("MySQL Connected Successfully");
});

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Backend Working" });
});

// REGISTER
app.post("/register", async (req, res) => {
  try {
    console.log("Register request received:", req.body);
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    // Check if user exists
    db.query("SELECT * FROM users WHERE username=?", [username], async (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ message: "Database error" });
      }

      if (result.length > 0) {
        return res.status(400).json({ message: "Username already exists" });
      }

      // Hash password and create user
      const hashed = await bcrypt.hash(password, 10);
      
      db.query(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username, hashed],
        (err, result) => {
          if (err) {
            console.error("Insert error:", err);
            return res.status(500).json({ message: "Error creating user" });
          }
          console.log("User created successfully:", result.insertId);
          res.status(201).json({ 
            id: result.insertId, 
            username: username,
            message: "Registered successfully" 
          });
        }
      );
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
app.post("/login", (req, res) => {
  try {
    console.log("Login request received:", req.body);
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    db.query("SELECT * FROM users WHERE username=?", [username], async (err, result) => {
      if (err) {
        console.error("Login query error:", err);
        return res.status(500).json({ message: "Database error" });
      }

      if (result.length === 0) {
        return res.status(401).json({ message: "Invalid username or password" });
      }

      const user = result[0];
      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({ message: "Invalid username or password" });
      }

      console.log("Login successful for user:", user.id);
      res.json({ 
        id: user.id, 
        username: user.username,
        message: "Login successful" 
      });
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET transactions
app.get("/transactions/:userId", (req, res) => {
  try {
    const userId = req.params.userId;
    console.log("Fetching transactions for user:", userId);

    db.query(
      "SELECT * FROM transactions WHERE user_id=? ORDER BY date DESC",
      [userId],
      (err, result) => {
        if (err) {
          console.error("Get transactions error:", err);
          return res.status(500).json({ message: "Error fetching transactions" });
        }
        console.log(`Found ${result.length} transactions`);
        res.json(result);
      }
    );
  } catch (error) {
    console.error("Get transactions error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// CREATE transaction
app.post("/transactions", (req, res) => {
  try {
    console.log("Create transaction request:", req.body);
    const { user_id, amount, type, category, description, date } = req.body;

    if (!user_id || !amount || !type || !category || !date) {
      return res.status(400).json({ 
        message: "Missing required fields",
        received: { user_id, amount, type, category, date }
      });
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: "Amount must be a positive number" });
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: "Type must be 'income' or 'expense'" });
    }

    const query = "INSERT INTO transactions (user_id, amount, type, category, description, date) VALUES (?, ?, ?, ?, ?, ?)";
    const values = [user_id, parsedAmount, type, category, description || null, date];

    db.query(query, values, (err, result) => {
      if (err) {
        console.error("Create transaction SQL error:", err);
        return res.status(500).json({ 
          message: "Database error",
          error: err.message 
        });
      }

      console.log("Transaction created successfully:", result.insertId);
      res.status(201).json({ 
        message: "Transaction created successfully",
        id: result.insertId 
      });
    });
  } catch (error) {
    console.error("Create transaction error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE transaction
app.put("/transactions/:id", (req, res) => {
  try {
    const { amount, type, category, description, date } = req.body;
    const transactionId = req.params.id;

    console.log("Updating transaction:", transactionId, req.body);

    db.query(
      "UPDATE transactions SET amount=?, type=?, category=?, description=?, date=? WHERE id=?",
      [amount, type, category, description, date, transactionId],
      (err, result) => {
        if (err) {
          console.error("Update transaction error:", err);
          return res.status(500).json({ message: "Error updating transaction" });
        }

        if (result.affectedRows === 0) {
          return res.status(404).json({ message: "Transaction not found" });
        }

        console.log("Transaction updated successfully");
        res.json({ message: "Transaction updated successfully" });
      }
    );
  } catch (error) {
    console.error("Update transaction error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE transaction
app.delete("/transactions/:id", (req, res) => {
  try {
    const transactionId = req.params.id;
    console.log("Deleting transaction:", transactionId);

    db.query(
      "DELETE FROM transactions WHERE id=?",
      [transactionId],
      (err, result) => {
        if (err) {
          console.error("Delete transaction error:", err);
          return res.status(500).json({ message: "Error deleting transaction" });
        }

        if (result.affectedRows === 0) {
          return res.status(404).json({ message: "Transaction not found" });
        }

        console.log("Transaction deleted successfully");
        res.json({ message: "Transaction deleted successfully" });
      }
    );
  } catch (error) {
    console.error("Delete transaction error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// SUMMARY
app.get("/summary/:userId", (req, res) => {
  try {
    const userId = req.params.userId;
    console.log("Fetching summary for user:", userId);

    const sql = `
      SELECT 
        COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END), 0) as totalIncome,
        COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END), 0) as totalExpense
      FROM transactions WHERE user_id=?
    `;

    db.query(sql, [userId], (err, result) => {
      if (err) {
        console.error("Summary query error:", err);
        return res.status(500).json({ message: "Error fetching summary" });
      }

      const income = parseFloat(result[0].totalIncome) || 0;
      const expense = parseFloat(result[0].totalExpense) || 0;

      db.query(
        "SELECT category, COALESCE(SUM(amount), 0) as total FROM transactions WHERE user_id=? GROUP BY category",
        [userId],
        (err2, categoryResult) => {
          if (err2) {
            console.error("Category summary error:", err2);
            return res.status(500).json({ message: "Error fetching category summary" });
          }

          res.json({
            totalIncome: income,
            totalExpense: expense,
            balance: income - expense,
            categoryTotals: categoryResult
          });
        }
      );
    });
  } catch (error) {
    console.error("Summary error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});