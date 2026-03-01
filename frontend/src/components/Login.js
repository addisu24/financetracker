import { useState, useCallback } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  IconButton,
  InputAdornment,
  Alert,
  CircularProgress,
  Link,
  Avatar,
} from "@mui/material";
import { 
  Visibility, 
  VisibilityOff,
  Login as LoginIcon,
  Email,
  Lock,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import API from "../api";

function Login() {
  const navigate = useNavigate();

  // Ethio Telecom brand colors
  const ethioGreen = '#00843D';
  const ethioYellow = '#FFD100';
  const ethioDarkGreen = '#006832';
  const ethioRed = '#DA121A';

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await API.post("/auth/login", formData);

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  // tsParticles initialization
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
          distance: 150,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: [ethioGreen, ethioYellow, ethioRed],
      },
      links: {
        color: ethioYellow,
        distance: 150,
        enable: true,
        opacity: 0.3,
        width: 1,
        triangles: {
          enable: true,
          opacity: 0.1,
        },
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
      },
      opacity: {
        value: 0.6,
        random: true,
        anim: {
          enable: true,
          speed: 1,
          opacity_min: 0.1,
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
  };

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: `linear-gradient(135deg, ${ethioGreen} 0%, ${ethioDarkGreen} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* tsParticles Background */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
        }}
      >
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={particlesOptions}
        />
      </Box>

      {/* Animated wave overlay */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '100px',
          background: `linear-gradient(transparent, ${ethioGreen}80)`,
          zIndex: 1,
        }}
      />

      {/* Ethiopian pattern decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: `linear-gradient(90deg, ${ethioGreen} 0%, ${ethioYellow} 25%, ${ethioRed} 50%, ${ethioYellow} 75%, ${ethioGreen} 100%)`,
          zIndex: 2,
          boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
          animation: 'slide 3s ease-in-out infinite',
          '@keyframes slide': {
            '0%, 100%': { opacity: 0.8 },
            '50%': { opacity: 1 },
          },
        }}
      />
      
      <Container maxWidth="xs" sx={{ position: 'relative', zIndex: 2 }}>
        <Paper
          elevation={24}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${ethioYellow}60`,
            transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
            animation: 'float 6s ease-in-out infinite',
            '@keyframes float': {
              '0%, 100%': { transform: 'translateY(0px)' },
              '50%': { transform: 'translateY(-5px)' },
            },
            '&:hover': {
              transform: 'translateY(-3px) scale(1.01)',
              boxShadow: `0 20px 40px ${ethioGreen}80`,
              border: `1px solid ${ethioYellow}`,
            },
          }}
        >
          {/* Logo Section with Animation */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              mb: 2.5,
              animation: 'fadeInDown 1s ease-out',
              '@keyframes fadeInDown': {
                from: {
                  opacity: 0,
                  transform: 'translateY(-20px)',
                },
                to: {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
            }}
          >
            <Box
              sx={{
                position: 'relative',
                mb: 1.5,
                animation: 'rotate 10s linear infinite',
                '@keyframes rotate': {
                  from: { transform: 'rotate(0deg)' },
                  to: { transform: 'rotate(360deg)' },
                },
              }}
            >
              <Avatar
                sx={{
                  bgcolor: ethioGreen,
                  width: 60,
                  height: 60,
                  boxShadow: `0 5px 15px ${ethioGreen}80`,
                  border: `2px solid ${ethioYellow}`,
                }}
              >
                <LoginIcon sx={{ fontSize: 30, color: ethioYellow }} />
              </Avatar>
              {/* Pulsing ring effect */}
              <Box
                sx={{
                  position: 'absolute',
                  top: -5,
                  left: -5,
                  right: -5,
                  bottom: -5,
                  border: `2px solid ${ethioYellow}`,
                  borderRadius: '50%',
                  animation: 'pulseRing 2s ease-out infinite',
                  '@keyframes pulseRing': {
                    '0%': {
                      transform: 'scale(0.8)',
                      opacity: 0.5,
                    },
                    '100%': {
                      transform: 'scale(1.2)',
                      opacity: 0,
                    },
                  },
                }}
              />
            </Box>
            
            <Typography
              variant="h5"
              component="h1"
              sx={{
                fontWeight: 700,
                color: ethioGreen,
                mb: 0.5,
                letterSpacing: '-0.5px',
                textShadow: `1px 1px 3px ${ethioGreen}30`,
                fontSize: '1.5rem',
              }}
            >
              እንኳን ደህና መጡ
            </Typography>
            
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 500,
                color: ethioDarkGreen,
                mb: 0.5,
                fontSize: '1rem',
              }}
            >
              Welcome Back
            </Typography>
            
            <Typography
              variant="caption"
              sx={{
                color: ethioGreen + 'CC',
                maxWidth: 240,
                textAlign: 'center',
                fontWeight: 500,
                fontSize: '0.75rem',
              }}
            >
              Personal Finance Tracker
            </Typography>
          </Box>

          {error && (
            <Alert 
              severity="error" 
              sx={{ 
                mb: 2,
                borderRadius: 2,
                border: `1px solid ${ethioYellow}`,
                animation: 'shake 0.5s ease-in-out',
                '@keyframes shake': {
                  '0%, 100%': { transform: 'translateX(0)' },
                  '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
                  '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
                },
                py: 0,
                fontSize: '0.875rem',
              }}
            >
              {error}
            </Alert>
          )}

          <Box component="form" noValidate>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              size="small"
              margin="dense"
              value={formData.email}
              onChange={handleChange}
              onKeyPress={handleKeyPress}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: ethioGreen, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                animation: 'fadeInLeft 0.8s ease-out',
                '@keyframes fadeInLeft': {
                  from: {
                    opacity: 0,
                    transform: 'translateX(-20px)',
                  },
                  to: {
                    opacity: 1,
                    transform: 'translateX(0)',
                  },
                },
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  transition: 'all 0.3s',
                  '&:hover': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: ethioGreen,
                      borderWidth: '2px',
                    },
                  },
                  '&.Mui-focused': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: ethioYellow,
                      borderWidth: '2px',
                    },
                  },
                },
                '& .MuiInputLabel-root': {
                  fontSize: '0.875rem',
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: ethioGreen,
                },
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              size="small"
              margin="dense"
              value={formData.password}
              onChange={handleChange}
              onKeyPress={handleKeyPress}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: ethioGreen, fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                      sx={{
                        color: ethioGreen,
                        '&:hover': {
                          backgroundColor: ethioGreen + '10',
                          transform: 'scale(1.1)',
                        },
                        transition: 'all 0.2s',
                      }}
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                animation: 'fadeInRight 0.8s ease-out',
                '@keyframes fadeInRight': {
                  from: {
                    opacity: 0,
                    transform: 'translateX(20px)',
                  },
                  to: {
                    opacity: 1,
                    transform: 'translateX(0)',
                  },
                },
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  transition: 'all 0.3s',
                  '&:hover': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: ethioGreen,
                      borderWidth: '2px',
                    },
                  },
                  '&.Mui-focused': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: ethioYellow,
                      borderWidth: '2px',
                    },
                  },
                },
                '& .MuiInputLabel-root': {
                  fontSize: '0.875rem',
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: ethioGreen,
                },
              }}
            />

            <Box 
              sx={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: 0.5,
                mb: 1.5,
                animation: 'fadeInUp 1s ease-out',
                '@keyframes fadeInUp': {
                  from: {
                    opacity: 0,
                    transform: 'translateY(20px)',
                  },
                  to: {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    backgroundColor: ethioYellow,
                    borderRadius: '50%',
                    mr: 1,
                    animation: 'blink 2s infinite',
                    '@keyframes blink': {
                      '0%, 100%': { opacity: 1 },
                      '50%': { opacity: 0.3 },
                    },
                  }}
                />
                <Link
                  component="button"
                  variant="caption"
                  onClick={() => navigate("/help")}
                  sx={{
                    color: ethioGreen,
                    textDecoration: 'none',
                    fontSize: '0.75rem',
                    transition: 'all 0.2s',
                    '&:hover': {
                      color: ethioDarkGreen,
                      transform: 'translateX(3px)',
                    },
                  }}
                >
                  Need help?
                </Link>
              </Box>
              
              <Link
                component="button"
                variant="caption"
                onClick={() => navigate("/forgot")}
                sx={{
                  color: ethioGreen,
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: '0.75rem',
                  position: 'relative',
                  transition: 'all 0.2s',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    width: '0%',
                    height: '2px',
                    bottom: -2,
                    left: 0,
                    backgroundColor: ethioYellow,
                    transition: 'width 0.3s ease-in-out',
                  },
                  '&:hover': {
                    color: ethioDarkGreen,
                    '&::after': {
                      width: '100%',
                    },
                  },
                }}
              >
                Forgot Password?
              </Link>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="medium"
              onClick={handleLogin}
              disabled={loading}
              sx={{
                mt: 1,
                mb: 2,
                py: 1,
                borderRadius: 2.5,
                background: `linear-gradient(145deg, ${ethioGreen}, ${ethioDarkGreen})`,
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: 'white',
                boxShadow: `0 4px 10px ${ethioGreen}60`,
                transition: 'all 0.3s',
                border: `1px solid ${ethioYellow}`,
                animation: 'pulse 2s infinite',
                '@keyframes pulse': {
                  '0%': {
                    boxShadow: `0 0 0 0 ${ethioGreen}80`,
                  },
                  '70%': {
                    boxShadow: `0 0 0 6px ${ethioGreen}00`,
                  },
                  '100%': {
                    boxShadow: `0 0 0 0 ${ethioGreen}00`,
                  },
                },
                '&:hover': {
                  transform: 'translateY(-2px) scale(1.01)',
                  boxShadow: `0 10px 20px ${ethioGreen}80`,
                  background: `linear-gradient(145deg, ${ethioDarkGreen}, ${ethioGreen})`,
                  animation: 'none',
                },
                '&:disabled': {
                  background: '#cccccc',
                  border: 'none',
                  animation: 'none',
                },
              }}
            >
              {loading ? (
                <CircularProgress size={20} sx={{ color: ethioYellow }} />
              ) : (
                'Sign In'
              )}
            </Button>

            <Box 
              sx={{ 
                position: 'relative',
                textAlign: 'center',
                animation: 'fadeIn 1.2s ease-out',
                '@keyframes fadeIn': {
                  from: { opacity: 0 },
                  to: { opacity: 1 },
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: 0,
                  right: 0,
                  height: '1px',
                  background: `linear-gradient(90deg, transparent, ${ethioYellow}, ${ethioRed}, ${ethioYellow}, transparent)`,
                },
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  display: 'inline-block',
                  px: 1.5,
                  backgroundColor: 'white',
                  position: 'relative',
                  color: ethioGreen,
                  fontWeight: 600,
                  fontSize: '0.7rem',
                }}
              >
                New to Ethio Telecom?
              </Typography>
            </Box>

            <Box textAlign="center" mt={2}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => navigate("/register")}
                sx={{
                  borderRadius: 2.5,
                  py: 0.5,
                  px: 3,
                  borderColor: ethioGreen,
                  borderWidth: '1.5px',
                  color: ethioGreen,
                  textTransform: 'none',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  transition: 'all 0.3s',
                  animation: 'bounce 2s infinite',
                  '@keyframes bounce': {
                    '0%, 100%': {
                      transform: 'translateY(0)',
                    },
                    '50%': {
                      transform: 'translateY(-3px)',
                    },
                  },
                  '&:hover': {
                    borderColor: ethioYellow,
                    backgroundColor: ethioGreen + '10',
                    transform: 'scale(1.05)',
                    color: ethioDarkGreen,
                    animation: 'none',
                  },
                }}
              >
                Create Account
              </Button>
            </Box>
          </Box>
        </Paper>

        {/* Animated particles capture effect */}
        <Box
          sx={{
            position: 'absolute',
            top: -15,
            left: -15,
            width: 60,
            height: 60,
            background: `radial-gradient(circle, ${ethioYellow}40 0%, transparent 70%)`,
            borderRadius: '50%',
            zIndex: 1,
            animation: 'pulseGlow 3s infinite',
            '@keyframes pulseGlow': {
              '0%, 100%': {
                transform: 'scale(1)',
                opacity: 0.3,
              },
              '50%': {
                transform: 'scale(1.3)',
                opacity: 0.6,
              },
            },
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -20,
            right: -20,
            width: 90,
            height: 90,
            background: `radial-gradient(circle, ${ethioGreen}40 0%, transparent 70%)`,
            borderRadius: '50%',
            zIndex: 1,
            animation: 'pulseGlow 4s infinite reverse',
          }}
        />
        
        {/* Ethiopian flag colors floating */}
        {[ethioGreen, ethioYellow, ethioRed].map((color, index) => (
          <Box
            key={index}
            sx={{
              position: 'absolute',
              bottom: 15 + index * 8,
              right: 15 + index * 4,
              width: 6,
              height: 6,
              backgroundColor: color,
              borderRadius: '50%',
              zIndex: 1,
              animation: `float${index} 3s ease-in-out infinite`,
              [`@keyframes float${index}`]: {
                '0%, 100%': {
                  transform: 'translate(0, 0)',
                },
                '50%': {
                  transform: `translate(${index * 3}px, -${8 + index * 3}px)`,
                },
              },
            }}
          />
        ))}
      </Container>
    </Box>
  );
}

export default Login;