import React, { useState, useCallback } from "react";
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
  Login as LoginIcon,
  Person,
  Lock,
  Visibility,
  VisibilityOff,
  AccountCircle
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import API from "../api";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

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
    }
  }
});

// Styled components with Ethio telecom styling
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 8px 32px rgba(27, 94, 32, 0.2)',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  maxWidth: '400px',
  margin: '0 auto',
  border: '2px solid #FFC107',
  position: 'relative',
  zIndex: 2,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 40px rgba(255, 193, 7, 0.3)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2.5),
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
  '& .MuiInputBase-input': {
    padding: '12px 14px',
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
  fontSize: '0.95rem',
  fontWeight: 'bold',
  textTransform: 'none',
  padding: theme.spacing(1.2),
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

const AnimatedBox = styled(Box)({
  animation: 'fadeInUp 0.8s ease-out',
  '@keyframes fadeInUp': {
    '0%': {
      opacity: 0,
      transform: 'translateY(30px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
});

const ParticlesContainer = styled(Box)({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  zIndex: 1,
});

const ContentContainer = styled(Box)({
  position: 'relative',
  zIndex: 2,
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

function Login({ setUser, setShowLogin }) {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState({
    username: false,
    password: false
  });
  const [debugInfo, setDebugInfo] = useState("");

  // Initialize particles
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesOptions = {
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: "push",
        },
        onHover: {
          enable: true,
          mode: "repulse",
          parallax: {
            enable: true,
            force: 60,
            smooth: 10
          }
        },
        resize: true,
      },
      modes: {
        push: {
          quantity: 4,
        },
        repulse: {
          distance: 100,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: ["#1B5E20", "#4CAF50", "#FFC107", "#FFD54F", "#FFFFFF"],
      },
      links: {
        color: "#FFC107",
        distance: 150,
        enable: true,
        opacity: 0.3,
        width: 1,
        triangles: {
          enable: true,
          color: "#1B5E20",
          opacity: 0.1
        }
      },
      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce",
        },
        random: true,
        speed: 2,
        straight: false,
        attract: {
          enable: true,
          rotateX: 600,
          rotateY: 1200
        }
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 80,
        limit: 100
      },
      opacity: {
        value: 0.6,
        random: true,
        anim: {
          enable: true,
          speed: 1,
          opacity_min: 0.2,
          sync: false
        }
      },
      shape: {
        type: ["circle", "triangle", "polygon"],
        options: {
          polygon: {
            sides: 6
          }
        }
      },
      size: {
        value: { min: 2, max: 6 },
        random: true,
        anim: {
          enable: true,
          speed: 2,
          size_min: 0.5,
          sync: false
        }
      },
    },
    detectRetina: true,
    emitters: {
      direction: "none",
      rate: {
        quantity: 2,
        delay: 0.5
      },
      size: {
        width: 100,
        height: 100
      },
      position: {
        x: 50,
        y: 50
      }
    }
  };

  const handleLogin = async () => {
    // Mark all fields as touched
    setTouched({
      username: true,
      password: true
    });

    // Validate form
    if (!form.username.trim() || !form.password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    setError("");
    setDebugInfo("");

    try {
      console.log("Login attempt for:", form.username);
      console.log("Sending request to:", "/login");
      
      const res = await API.post("/login", {
        username: form.username.trim(),
        password: form.password
      });

      console.log("Full response:", res);
      console.log("Response data:", res.data);
      console.log("Response status:", res.status);
      console.log("Response headers:", res.headers);

      // Log the exact structure of response.data
      console.log("Response data type:", typeof res.data);
      console.log("Response data keys:", Object.keys(res.data));

      // Try to extract user data from different possible response formats
      let userData = null;

      // Format 1: Direct {id, username}
      if (res.data && res.data.id && res.data.username) {
        userData = {
          id: res.data.id,
          username: res.data.username
        };
        console.log("Format 1 matched: Direct user object");
      }
      // Format 2: {user: {id, username}}
      else if (res.data && res.data.user && res.data.user.id && res.data.user.username) {
        userData = {
          id: res.data.user.id,
          username: res.data.user.username
        };
        console.log("Format 2 matched: Nested user object");
      }
      // Format 3: {data: {id, username}}
      else if (res.data && res.data.data && res.data.data.id && res.data.data.username) {
        userData = {
          id: res.data.data.id,
          username: res.data.data.username
        };
        console.log("Format 3 matched: Data wrapper");
      }
      // Format 4: {success: true, user: {id, username}}
      else if (res.data && res.data.success && res.data.user && res.data.user.id) {
        userData = {
          id: res.data.user.id,
          username: res.data.user.username
        };
        console.log("Format 4 matched: Success wrapper");
      }

      if (userData) {
        // Store user data
        localStorage.setItem("user", JSON.stringify(userData));
        console.log("User stored in localStorage:", userData);
        setUser(userData);
      } else {
        // Show debug info
        const debug = `Received: ${JSON.stringify(res.data, null, 2)}`;
        console.error("No matching format found. Data:", debug);
        setDebugInfo(debug);
        setError("Invalid response format from server");
      }
    } catch (err) {
      console.error("Login error - Full error:", err);
      console.error("Login error - Response:", err.response);
      console.error("Login error - Request:", err.request);
      
      let errorMessage = "Login failed";
      
      if (err.response) {
        // The request was made and the server responded with a status code
        console.error("Error status:", err.response.status);
        console.error("Error data:", err.response.data);
        
        errorMessage = err.response.data?.message || 
                      err.response.data?.error || 
                      `Server error: ${err.response.status}`;
        
        // Show more details for debugging
        if (err.response.status === 400) {
          errorMessage = "Bad request. Please check your input.";
        } else if (err.response.status === 401) {
          errorMessage = "Invalid username or password";
        } else if (err.response.status === 404) {
          errorMessage = "Login endpoint not found. Check if backend is running.";
        } else if (err.response.status === 500) {
          errorMessage = "Server error. Please try again later.";
        }
      } else if (err.request) {
        // The request was made but no response was received
        console.error("No response received:", err.request);
        errorMessage = "Cannot connect to server. Please check if backend is running on port 5000";
      } else {
        // Something happened in setting up the request
        console.error("Error message:", err.message);
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleLogin();
    }
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };

  const isFieldError = (field) => {
    return touched[field] && !form[field].trim();
  };

  return (
    <ThemeProvider theme={ethioTheme}>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0A3B0A 0%, #1B5E20 30%, #FFC107 70%, #1B5E20 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Particles Background */}
        <ParticlesContainer>
          <Particles
            id="tsparticles"
            init={particlesInit}
            options={particlesOptions}
            style={{
              width: '100%',
              height: '100%',
            }}
          />
        </ParticlesContainer>

        {/* Content */}
        <ContentContainer>
          <Container maxWidth="xs" sx={{ position: 'relative', zIndex: 2 }}>
            <AnimatedBox>
              <StyledPaper elevation={2}>
                {/* Header with Ethio telecom colors */}
                <Box display="flex" flexDirection="column" alignItems="center" mb={1.5}>
                  <Avatar
                    sx={{
                      width: 70,
                      height: 70,
                      background: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 100%)',
                      mb: 1,
                      boxShadow: '0 4px 15px rgba(27, 94, 32, 0.3)',
                      border: '2px solid #FFFFFF',
                      animation: 'pulse 2s infinite',
                      '@keyframes pulse': {
                        '0%': {
                          boxShadow: '0 0 0 0 rgba(255, 193, 7, 0.4)',
                        },
                        '70%': {
                          boxShadow: '0 0 0 10px rgba(255, 193, 7, 0)',
                        },
                        '100%': {
                          boxShadow: '0 0 0 0 rgba(255, 193, 7, 0)',
                        },
                      },
                    }}
                  >
                    <AccountCircle sx={{ fontSize: 40, color: '#FFFFFF' }} />
                  </Avatar>
                  <Typography 
                    variant="h5"
                    fontWeight="bold"
                    sx={{
                      background: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      mb: 0.5,
                      textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                    }}
                  >
                    Welcome Back
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: '#1B5E20',
                      fontWeight: 500,
                      textAlign: 'center',
                      fontSize: '0.9rem'
                    }}
                  >
                    Sign in to continue to your account
                  </Typography>
                </Box>

                {/* Error Alert - Styled with Ethio telecom colors */}
                {error && (
                  <Alert 
                    severity="error" 
                    sx={{ 
                      mb: 2,
                      borderRadius: 1.5,
                      py: 0.5,
                      fontSize: '0.9rem',
                      borderLeft: '4px solid #FFC107',
                      animation: 'slideIn 0.3s ease-out',
                      '@keyframes slideIn': {
                        from: { opacity: 0, transform: 'translateY(-10px)' },
                        to: { opacity: 1, transform: 'translateY(0)' },
                      }
                    }}
                    onClose={() => setError("")}
                  >
                    {error}
                  </Alert>
                )}

                {/* Debug Info - Styled with Ethio telecom colors */}
                {debugInfo && (
                  <Alert 
                    severity="info" 
                    sx={{ 
                      mb: 2,
                      borderRadius: 1.5,
                      maxHeight: '150px',
                      overflow: 'auto',
                      fontSize: '0.75rem',
                      py: 0.5,
                      borderLeft: '4px solid #1B5E20',
                    }}
                    onClose={() => setDebugInfo("")}
                  >
                    <strong style={{ color: '#1B5E20' }}>Debug Info:</strong>
                    <pre style={{ margin: '5px 0 0 0', whiteSpace: 'pre-wrap', color: '#666' }}>
                      {debugInfo}
                    </pre>
                  </Alert>
                )}

                {/* Form */}
                <Box component="form" noValidate>
                  <StyledTextField
                    label="Username"
                    fullWidth
                    margin="dense"
                    size="small"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    onKeyPress={handleKeyPress}
                    onBlur={() => handleBlur('username')}
                    error={isFieldError('username')}
                    helperText={isFieldError('username') ? "Username is required" : ""}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: '#1B5E20', fontSize: 20 }} />
                        </InputAdornment>
                      ),
                    }}
                    placeholder="Enter your username"
                    disabled={isLoading}
                  />

                  <StyledTextField
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    fullWidth
                    margin="dense"
                    size="small"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    onKeyPress={handleKeyPress}
                    onBlur={() => handleBlur('password')}
                    error={isFieldError('password')}
                    helperText={isFieldError('password') ? "Password is required" : ""}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: '#1B5E20', fontSize: 20 }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            size="small"
                            disabled={isLoading}
                            sx={{ color: '#1B5E20' }}
                          >
                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    placeholder="Enter your password"
                    disabled={isLoading}
                  />

                  {/* Forgot Password Link */}
                  <Box textAlign="right" mt={0.5}>
                    <Button
                      variant="text"
                      size="small"
                      sx={{ 
                        textTransform: 'none',
                        color: '#1B5E20',
                        fontSize: '0.8rem',
                        '&:hover': {
                          background: 'transparent',
                          color: '#FFC107',
                          textDecoration: 'underline',
                          transform: 'scale(1.05)',
                        },
                        transition: 'all 0.2s',
                      }}
                      onClick={() => alert('Password reset functionality coming soon!')}
                      disabled={isLoading}
                    >
                      Forgot Password?
                    </Button>
                  </Box>

                  {/* Login Button */}
                  <GradientButton
                    fullWidth
                    onClick={handleLogin}
                    disabled={isLoading}
                    startIcon={isLoading ? <CircularProgress size={18} sx={{ color: '#FFFFFF' }} /> : <LoginIcon fontSize="small" />} 
                    sx={{ 
                      mt: 2,
                      position: 'relative',
                      overflow: 'hidden',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: '-100%',
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                        transition: 'left 0.5s',
                      },
                      '&:hover::after': {
                        left: '100%',
                      },
                    }}
                  >
                    {isLoading ? 'Signing in...' : 'Sign In'}
                  </GradientButton>

                  <Divider sx={{ my: 2, borderColor: '#FFC107' }}>
                    <Typography variant="body2" sx={{ color: '#1B5E20', px: 1, fontSize: '0.8rem', fontWeight: 500 }}>
                      New to FinanceTracker?
                    </Typography>
                  </Divider>

                  {/* Register Link */}
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => setShowLogin(false)}
                    disabled={isLoading}
                    sx={{
                      py: 1.2,
                      borderRadius: 1.5,
                      textTransform: 'none',
                      fontSize: '0.9rem',
                      borderColor: '#FFC107',
                      color: '#FFC107',
                      borderWidth: 2,
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.3s',
                      '&:hover': {
                        borderColor: '#1B5E20',
                        color: '#1B5E20',
                        borderWidth: 2,
                        backgroundColor: 'rgba(27, 94, 32, 0.04)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 15px rgba(27, 94, 32, 0.2)',
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: '-100%',
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255,193,7,0.1), transparent)',
                        transition: 'left 0.5s',
                      },
                      '&:hover::before': {
                        left: '100%',
                      },
                    }}
                  >
                    Create New Account
                  </Button>
                </Box>
              </StyledPaper>
            </AnimatedBox>
          </Container>
        </ContentContainer>
      </Box>
    </ThemeProvider>
  );
}

export default Login;