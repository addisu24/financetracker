import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  IconButton,
  Tabs,
  Tab,
  InputAdornment,
  Snackbar,
  Alert,
  Divider,
  Card,
  CardContent,
  alpha,
  Tooltip,
} from "@mui/material";
import {
  PhotoCamera,
  LockReset,
  Visibility,
  VisibilityOff,
  Save,
  ArrowBack,
} from "@mui/icons-material";
import API from "../api";

function Profile() {
  const navigate = useNavigate();

  const [tabValue, setTabValue] = useState(0);
  const [profile, setProfile] = useState({});
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState({ text: "", severity: "info" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwords, setPasswords] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  const loadProfile = async () => {
    try {
      const res = await API.get("/profile");
      setProfile(res.data || {});
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setMessage({ text: "", severity: "info" });
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage({ text: "Select an image first", severity: "warning" });
      return;
    }
    const formData = new FormData();
    formData.append("picture", file);

    try {
      await API.post("/profile/picture", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage({ text: "Picture updated!", severity: "success" });
      setFile(null);
      setPreview(null);
      loadProfile();
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Upload failed",
        severity: "error",
      });
    }
  };

  const handlePasswordChange = async () => {
    if (!passwords.old_password || !passwords.new_password || !passwords.confirm_password) {
      setMessage({ text: "Fill in all fields", severity: "warning" });
      return;
    }

    if (passwords.new_password !== passwords.confirm_password) {
      setMessage({ text: "New passwords do not match", severity: "error" });
      return;
    }

    if (passwords.new_password.length < 8) {
      setMessage({ text: "Password must be at least 8 characters", severity: "warning" });
      return;
    }

    try {
      // Only send old_password and new_password to the API
      const { confirm_password, ...passwordData } = passwords;
      await API.post("/profile/change-password", passwordData);
      setMessage({ text: "Password changed successfully!", severity: "success" });
      setPasswords({ old_password: "", new_password: "", confirm_password: "" });
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Password change failed",
        severity: "error",
      });
    }
  };

  const avatarSrc = preview || profile.profile_picture
    ? preview || `http://localhost:5000/uploads/${profile.profile_picture}`
    : "/default-avatar.png";

  return (
    <Box sx={{ 
      minHeight: "100vh",
      bgcolor: "#e8f5e9",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      py: 2
    }}>
      <Container maxWidth="sm">
        <Card
          elevation={4}
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            bgcolor: (theme) => alpha(theme.palette.background.paper, 0.96),
            backdropFilter: "blur(10px)",
            border: "1px solid",
            borderColor: "divider",
            position: "relative",
            maxWidth: 580,
            mx: "auto",
          }}
        >
          {/* Back Button */}
          <Tooltip title="Go Back" arrow>
            <IconButton
              onClick={() => navigate(-1)}
              size="small"
              sx={{
                position: "absolute",
                top: 12,
                left: 12,
                zIndex: 10,
                bgcolor: (theme) => alpha(theme.palette.background.paper, 0.8),
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <ArrowBack fontSize="small" />
            </IconButton>
          </Tooltip>

          <Box sx={{ display: "flex", minHeight: 400 }}>
            {/* Vertical Sidebar */}
            <Box
              sx={{
                width: 160,
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
                borderRight: "1px solid",
                borderColor: "divider",
                p: 2,
                display: { xs: "none", md: "block" },
              }}
            >
              <Typography
                variant="body2"
                fontWeight={700}
                color="primary"
                gutterBottom
                sx={{ mb: 2, px: 1 }}
              >
                Account
              </Typography>

              <Tabs
                orientation="vertical"
                value={tabValue}
                onChange={handleTabChange}
                sx={{
                  "& .MuiTab-root": {
                    justifyContent: "flex-start",
                    minHeight: 40,
                    borderRadius: 2,
                    mb: 0.5,
                    px: 2,
                    py: 0.5,
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    "&.Mui-selected": {
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      fontWeight: 600,
                    },
                    "&:hover": {
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                    },
                  },
                  "& .MuiTabs-indicator": { display: "none" },
                }}
              >
                <Tab icon={<PhotoCamera fontSize="small" />} iconPosition="start" label="Picture" />
                <Tab icon={<LockReset fontSize="small" />} iconPosition="start" label="Password" />
              </Tabs>
            </Box>

            {/* Main Content */}
            <Box sx={{ flex: 1, p: { xs: 2.5, md: 3 }, pt: { xs: 6, md: 3 } }}>
              {/* Mobile back */}
              <IconButton
                onClick={() => navigate(-1)}
                size="small"
                sx={{ display: { md: "none" }, mb: 1.5 }}
              >
                <ArrowBack fontSize="small" /> 
                <Box component="span" sx={{ ml: 1, fontSize: "0.85rem" }}>Back</Box>
              </IconButton>

              {tabValue === 0 && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Box sx={{ position: "relative" }}>
                    <Avatar
                      src={avatarSrc}
                      sx={{
                        width: 110,
                        height: 110,
                        boxShadow: 3,
                        border: "3px solid",
                        borderColor: "background.paper",
                        transition: "all 0.25s",
                        "&:hover": { transform: "scale(1.06)" },
                      }}
                    />
                    <IconButton
                      color="primary"
                      component="label"
                      size="small"
                      sx={{
                        position: "absolute",
                        bottom: 4,
                        right: 4,
                        bgcolor: "background.paper",
                        boxShadow: 2,
                        "&:hover": { bgcolor: "primary.light" },
                        width: 32,
                        height: 32,
                      }}
                    >
                      <PhotoCamera fontSize="small" />
                      <input type="file" hidden accept="image/*" onChange={handleFileChange} />
                    </IconButton>
                  </Box>

                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<Save fontSize="small" />}
                    onClick={handleUpload}
                    disabled={!file}
                    sx={{ minWidth: 150, py: 0.8, fontSize: "0.85rem" }}
                  >
                    Update Picture
                  </Button>
                </Box>
              )}

              {tabValue === 1 && (
                <Box
                  sx={{
                    maxWidth: 320,
                    mx: "auto",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <TextField
                    fullWidth
                    size="small"
                    label="Current Password"
                    type={showPassword ? "text" : "password"}
                    value={passwords.old_password}
                    onChange={(e) =>
                      setPasswords({ ...passwords, old_password: e.target.value })
                    }
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setShowPassword((p) => !p)}
                          >
                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    fullWidth
                    size="small"
                    label="New Password"
                    type={showPassword ? "text" : "password"}
                    value={passwords.new_password}
                    onChange={(e) =>
                      setPasswords({ ...passwords, new_password: e.target.value })
                    }
                  />

                  <TextField
                    fullWidth
                    size="small"
                    label="Confirm New Password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={passwords.confirm_password}
                    onChange={(e) =>
                      setPasswords({ ...passwords, confirm_password: e.target.value })
                    }
                    error={passwords.confirm_password.length > 0 && passwords.new_password !== passwords.confirm_password}
                    helperText={
                      passwords.confirm_password.length > 0 && 
                      passwords.new_password !== passwords.confirm_password 
                        ? "Passwords do not match" 
                        : "Min. 8 characters"
                    }
                    FormHelperTextProps={{ 
                      sx: { 
                        fontSize: "0.7rem",
                        color: passwords.confirm_password.length > 0 && 
                               passwords.new_password !== passwords.confirm_password 
                               ? "error.main" 
                               : "text.secondary"
                      } 
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setShowConfirmPassword((p) => !p)}
                          >
                            {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Button
                    fullWidth
                    variant="contained"
                    size="small"
                    startIcon={<LockReset fontSize="small" />}
                    onClick={handlePasswordChange}
                    sx={{ py: 1, fontSize: "0.85rem", mt: 1 }}
                  >
                    Change Password
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
        </Card>

        <Snackbar
          open={!!message.text}
          autoHideDuration={4000}
          onClose={() => setMessage({ text: "", severity: "info" })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setMessage({ text: "", severity: "info" })}
            severity={message.severity}
            variant="filled"
            sx={{ width: "100%", maxWidth: 350, fontSize: "0.85rem" }}
          >
            {message.text}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}

export default Profile;