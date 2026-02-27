// components/Register.js
import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Paper,
  InputAdornment,
  IconButton,
  Avatar,
  Divider,
  CircularProgress,
  createTheme,
  ThemeProvider
} from "@mui/material";
import {
  Person,
  Lock,
  Visibility,
  VisibilityOff,
  AccountCircle,
  ArrowBack
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import API from "../api";

// Ethio telecom theme colors
const ethioTelecomTheme = {
  primary: {
    main: '#1B5E20', // Dark green
    light: '#4CAF50', // Light green
    dark: '#0A3B0A', // Darker green
    contrastText: '#FFFFFF'
  },
  secondary: {
    main: '#FFC107', // Amber/Gold
    light: '#FFD54F', // Light amber
    dark: '#FFA000', // Dark amber
    contrastText: '#000000'
  },
  background: {
    default: '#F5F5F5',
    paper: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 50%, #1B5E20 100%)'
  }
};

// Create custom theme
const ethioTheme = createTheme({
  palette: {
    primary: ethioTelecomTheme.primary,
    secondary: ethioTelecomTheme.secondary,
    background: ethioTelecomTheme.background
  },
  components: {
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          background: 'linear-gradient(45deg, #1B5E20 30%, #4CAF50 90%)',
          '&:hover': {
            background: 'linear-gradient(45deg, #4CAF50 30%, #1B5E20 90%)',
          }
        },
        outlinedPrimary: {
          borderColor: '#1B5E20',
          color: '#1B5E20',
          '&:hover': {
            borderColor: '#FFC107',
            backgroundColor: 'rgba(27, 94, 32, 0.04)',
          }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#1B5E20',
            },
            '&:hover fieldset': {
              borderColor: '#FFC107',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#1B5E20',
              borderWidth: 2,
            },
          },
          '& .MuiInputLabel-root': {
            color: '#1B5E20',
            '&.Mui-focused': {
              color: '#1B5E20',
            },
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: '#FFC107',
        },
      },
    },
  },
});

// Styled components with Ethio telecom styling
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  borderRadius: theme.spacing(3),
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 8px 32px rgba(27, 94, 32, 0.2)',
  border: '2px solid #FFC107', // Gold border
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 40px rgba(255, 193, 7, 0.3)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3),
  }
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(1),
    transition: 'all 0.2s',
    '& fieldset': {
      borderColor: '#1B5E20',
    },
    '&:hover fieldset': {
      borderColor: '#FFC107',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#1B5E20',
      borderWidth: 2,
    },
  },
  '& .MuiInputLabel-root': {
    color: '#1B5E20',
    '&.Mui-focused': {
      color: '#1B5E20',
    },
  },
}));

const GradientButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(1),
  fontSize: '1.1rem',
  fontWeight: 'bold',
  textTransform: 'none',
  padding: theme.spacing(1.5),
  background: 'linear-gradient(45deg, #1B5E20 30%, #4CAF50 90%)',
  color: 'white',
  boxShadow: '0 4px 15px rgba(27, 94, 32, 0.3)',
  transition: 'all 0.3s',
  border: '1px solid #FFC107',
  '&:hover': {
    background: 'linear-gradient(45deg, #4CAF50 30%, #1B5E20 90%)',
    boxShadow: '0 6px 20px rgba(255, 193, 7, 0.4)',
    transform: 'translateY(-2px)',
  },
  '&:disabled': {
    background: 'linear-gradient(45deg, #ccc 30%, #999 90%)',
    border: 'none',
  },
}));

const OutlineButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(1),
  textTransform: 'none',
  fontSize: '1rem',
  padding: theme.spacing(1.5),
  borderColor: '#FFC107',
  color: '#FFC107',
  borderWidth: 2,
  transition: 'all 0.3s',
  '&:hover': {
    borderColor: '#1B5E20',
    color: '#1B5E20',
    borderWidth: 2,
    backgroundColor: 'rgba(27, 94, 32, 0.04)',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 15px rgba(27, 94, 32, 0.2)',
  },
}));

const AnimatedBox = styled(Box)({
  animation: 'fadeIn 0.5s ease-out',
  '@keyframes fadeIn': {
    '0%': {
      opacity: 0,
      transform: 'translateY(20px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
});

// Pattern overlay component
const EthioPattern = styled(Box)({
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 20% 20%, rgba(255, 193, 7, 0.15) 0%, transparent 40%)',
    pointerEvents: 'none',
    animation: 'pulse 8s ease-in-out infinite',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 80% 80%, rgba(27, 94, 32, 0.15) 0%, transparent 40%)',
    pointerEvents: 'none',
    animation: 'pulse 8s ease-in-out infinite reverse',
  },
  '@keyframes pulse': {
    '0%, 100%': {
      opacity: 0.5,
    },
    '50%': {
      opacity: 1,
    },
  },
});

function Register({ setUser, setShowLogin }) {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    // Validate form
    if (!form.username.trim() || !form.password.trim() || !form.confirmPassword.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (form.username.length < 3) {
      setError("Username must be at least 3 characters long");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      console.log("Register - Attempting registration for username:", form.username);
      
      const response = await API.post("/register", {
        username: form.username.trim(),
        password: form.password
      });

      console.log("Register - Response:", response.data);

      if (response.data && response.data.success && response.data.user) {
        const userData = {
          id: response.data.user.id,
          username: response.data.user.username
        };
        
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        console.log("Register - Success! User set:", userData);
      } else {
        setError(response.data?.message || "Registration failed");
      }
    } catch (err) {
      console.error("Register - Error:", err);
      
      let errorMessage = "Registration failed";
      if (err.response) {
        errorMessage = err.response.data?.message || `Error: ${err.response.status}`;
      } else if (err.request) {
        errorMessage = "Cannot connect to server. Please check if backend is running.";
      } else {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemeProvider theme={ethioTheme}>
      <EthioPattern>
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 50%, #1B5E20 100%)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              width: '200%',
              height: '200%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 50%)',
              animation: 'rotate 20s linear infinite',
            },
            '@keyframes rotate': {
              '0%': { transform: 'rotate(0deg)' },
              '100%': { transform: 'rotate(360deg)' },
            },
          }}
        >
          <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
            <AnimatedBox>
              <StyledPaper elevation={2}>
                {/* Header with Ethio telecom colors */}
                <Box display="flex" flexDirection="column" alignItems="center" mb={4}>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      background: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 100%)',
                      mb: 2,
                      border: '2px solid #FFFFFF',
                      boxShadow: '0 4px 15px rgba(27, 94, 32, 0.3)',
                    }}
                  >
                    <AccountCircle sx={{ fontSize: 50, color: '#FFFFFF' }} />
                  </Avatar>
                  <Typography 
                    variant="h4" 
                    fontWeight="bold"
                    sx={{
                      background: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Create Account
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: '#1B5E20',
                      fontWeight: 500,
                      mt: 1 
                    }}
                  >
                    Sign up to get started
                  </Typography>
                </Box>

                {/* Error Alert - Styled with Ethio telecom colors */}
                {error && (
                  <Alert 
                    severity="error" 
                    sx={{ 
                      mb: 3, 
                      borderRadius: 2,
                      borderLeft: '4px solid #FFC107',
                      animation: 'slideIn 0.3s ease-out',
                      '@keyframes slideIn': {
                        from: { opacity: 0, transform: 'translateY(-10px)' },
                        to: { opacity: 1, transform: 'translateY(0)' },
                      }
                    }}
                  >
                    {error}
                  </Alert>
                )}

                {/* Form */}
                <Box component="form" noValidate>
                  {/* Username Field */}
                  <StyledTextField
                    label="Username"
                    fullWidth
                    margin="normal"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: '#1B5E20' }} />
                        </InputAdornment>
                      ),
                    }}
                    disabled={isLoading}
                  />

                  {/* Password Field */}
                  <StyledTextField
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    fullWidth
                    margin="normal"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: '#1B5E20' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton 
                            onClick={() => setShowPassword(!showPassword)} 
                            edge="end"
                            sx={{ color: '#1B5E20' }}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    disabled={isLoading}
                  />

                  {/* Confirm Password Field */}
                  <StyledTextField
                    label="Confirm Password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    fullWidth
                    margin="normal"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: '#1B5E20' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton 
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                            edge="end"
                            sx={{ color: '#1B5E20' }}
                          >
                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    disabled={isLoading}
                  />

                  {/* Password Requirements Hint */}
                  <Box sx={{ mt: 1, mb: 2 }}>
                    <Typography variant="caption" sx={{ color: '#666' }}>
                      Password must be at least 6 characters long
                    </Typography>
                  </Box>

                  {/* Register Button */}
                  <GradientButton
                    variant="contained"
                    fullWidth
                    onClick={handleRegister}
                    disabled={isLoading}
                    sx={{ mt: 2 }}
                    startIcon={isLoading ? <CircularProgress size={20} sx={{ color: '#FFFFFF' }} /> : null}
                  >
                    {isLoading ? 'Creating Account...' : 'Register'}
                  </GradientButton>

                  {/* Divider */}
                  <Divider sx={{ my: 3 }}>
                    <Typography variant="body2" sx={{ color: '#1B5E20', px: 2, fontWeight: 500 }}>
                      Already have an account?
                    </Typography>
                  </Divider>

                  {/* Back to Login Button */}
                  <OutlineButton
                    fullWidth
                    variant="outlined"
                    onClick={() => setShowLogin(true)}
                    disabled={isLoading}
                    startIcon={<ArrowBack sx={{ color: 'inherit' }} />}
                  >
                    Back to Login
                  </OutlineButton>
                </Box>
              </StyledPaper>
            </AnimatedBox>
          </Container>
        </Box>
      </EthioPattern>
    </ThemeProvider>
  );
}

export default Register;