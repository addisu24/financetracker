import { useState, useCallback } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  Box,
  Link,
  InputAdornment,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  Fade,
  Grow,
} from "@mui/material";
import {
  Email,
  Lock,
  QuestionAnswer,
  Security,
  ArrowBack,
  ArrowForward,
  Visibility,
  VisibilityOff,
  CheckCircle,
} from "@mui/icons-material";
import API from "../api";
import { useNavigate } from "react-router-dom";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

function ForgotPassword() {
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    email: "",
    security_question: "",
    security_answer: "",
    new_password: "",
  });

  // Sample Questions (same as register)
  const securityQuestions = [
    "What is your mother's maiden name?",
    "What was your first school name?",
    "What is your favorite food?",
    "What city were you born in?",
    "What was your childhood nickname?",
    "What is the name of your first pet?",
    "What is your favorite book?",
  ];

  const steps = ['Verify Email', 'Security', 'Reset Password'];

  // Initialize particles
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async (container) => {
    console.log("Particles loaded", container);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    if (error) setError("");
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    validateField(field);
  };

  const validateField = (field) => {
    const newErrors = { ...errors };
    
    switch(field) {
      case 'email':
        if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = "Invalid email format";
        }
        break;
      case 'new_password':
        if (formData.new_password && formData.new_password.length < 8) {
          newErrors.new_password = "Password must be at least 8 characters";
        }
        break;
      default:
        break;
    }
    
    setErrors(newErrors);
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 0) {
      if (!formData.email) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
    } else if (step === 1) {
      if (!formData.security_question) newErrors.security_question = "Please select a security question";
      if (!formData.security_answer) newErrors.security_answer = "Security answer is required";
    } else if (step === 2) {
      if (!formData.new_password) newErrors.new_password = "New password is required";
      else if (formData.new_password.length < 8) newErrors.new_password = "Password must be at least 8 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleReset = async () => {
    if (!validateStep(2)) return;

    setError("");
    
    try {
      await API.post("/auth/forgot-password", formData);
      setSuccess(true);
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Password reset failed. Please try again.");
    }
  };

  const renderStepContent = (step) => {
    switch(step) {
      case 0:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                margin="normal"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur('email')}
                error={touched.email && !!errors.email}
                helperText={touched.email && errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: '#2E7D32' }} />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                placeholder="Enter your registered email"
                sx={{ 
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': {
                      borderColor: '#FDD835',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2E7D32',
                    },
                  },
                }}
              />
              
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center' }}>
                We'll send a password reset link to your email address
              </Typography>
            </Box>
          </Fade>
        );

      case 1:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <TextField
                select
                fullWidth
                label="Security Question"
                name="security_question"
                margin="normal"
                value={formData.security_question}
                onChange={handleChange}
                onBlur={() => handleBlur('security_question')}
                error={touched.security_question && !!errors.security_question}
                helperText={touched.security_question && errors.security_question}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <QuestionAnswer sx={{ color: '#2E7D32' }} />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                sx={{ 
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': {
                      borderColor: '#FDD835',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2E7D32',
                    },
                  },
                }}
              >
                <MenuItem value="">
                  <em>Select your security question</em>
                </MenuItem>
                {securityQuestions.map((question, index) => (
                  <MenuItem key={index} value={question}>
                    {question}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                label="Your Answer"
                name="security_answer"
                margin="normal"
                value={formData.security_answer}
                onChange={handleChange}
                onBlur={() => handleBlur('security_answer')}
                error={touched.security_answer && !!errors.security_answer}
                helperText={touched.security_answer && errors.security_answer}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Security sx={{ color: '#2E7D32' }} />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                placeholder="Enter your security answer"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': {
                      borderColor: '#FDD835',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2E7D32',
                    },
                  },
                }}
              />
            </Box>
          </Fade>
        );

      case 2:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <TextField
                fullWidth
                label="New Password"
                name="new_password"
                type={showPassword ? "text" : "password"}
                margin="normal"
                value={formData.new_password}
                onChange={handleChange}
                onBlur={() => handleBlur('new_password')}
                error={touched.new_password && !!errors.new_password}
                helperText={touched.new_password && errors.new_password}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: '#2E7D32' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff sx={{ color: '#2E7D32' }} /> : <Visibility sx={{ color: '#2E7D32' }} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                placeholder="Enter new password (min. 8 characters)"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': {
                      borderColor: '#FDD835',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2E7D32',
                    },
                  },
                }}
              />
              
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                Password must be at least 8 characters long
              </Typography>
            </Box>
          </Fade>
        );

      default:
        return null;
    }
  };

  if (success) {
    return (
      <Box sx={{
        minHeight: '100vh',
        position: 'relative',
        bgcolor: '#1B5E20',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}>
        {/* TS Particles Background */}
        <Particles
          id="tsparticles"
          init={particlesInit}
          loaded={particlesLoaded}
          options={{
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            interactivity: {
              events: {
                onClick: { enable: true, mode: "push" },
                onHover: { enable: true, mode: "repulse", parallax: { enable: true, force: 60, smooth: 10 } },
                resize: true,
              },
              modes: {
                push: { quantity: 4 },
                repulse: { distance: 150, duration: 0.4 },
              },
            },
            particles: {
              color: { value: ["#FDD835", "#FFFFFF", "#FFD700", "#FFC107"] },
              links: {
                color: "#FDD835",
                distance: 150,
                enable: true,
                opacity: 0.3,
                width: 1,
                triangles: { enable: true, opacity: 0.1 }
              },
              move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: true,
                speed: 2,
                straight: false,
                attract: { enable: true, rotateX: 600, rotateY: 1200 }
              },
              number: {
                density: { enable: true, area: 800 },
                value: 80,
                limit: 100
              },
              opacity: {
                value: 0.5,
                random: true,
                animation: { enable: true, speed: 1, minimumValue: 0.1, sync: false }
              },
              shape: { type: ["circle", "triangle", "polygon"] },
              size: {
                value: { min: 2, max: 6 },
                random: true,
                animation: { enable: true, speed: 2, minimumValue: 0.1, sync: false }
              },
            },
            detectRetina: true,
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1,
          }}
        />
        
        <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 2 }}>
          <Paper sx={{ 
            p: 5, 
            borderRadius: 4,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '2px solid #FDD835',
            textAlign: 'center',
          }}>
            <CheckCircle sx={{ fontSize: 80, color: '#2E7D32', mb: 2 }} />
            <Typography variant="h5" gutterBottom sx={{ color: '#2E7D32', fontWeight: 600 }}>
              Password Reset Successful!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Your password has been reset successfully. Redirecting to login...
            </Typography>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      position: 'relative',
      bgcolor: '#1B5E20',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* TS Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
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
              value: ["#FDD835", "#FFFFFF", "#FFD700", "#FFC107"],
            },
            links: {
              color: "#FDD835",
              distance: 150,
              enable: true,
              opacity: 0.3,
              width: 1,
              triangles: {
                enable: true,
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
              value: 0.5,
              random: true,
              animation: {
                enable: true,
                speed: 1,
                minimumValue: 0.1,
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
              animation: {
                enable: true,
                speed: 2,
                minimumValue: 0.1,
                sync: false
              }
            },
          },
          detectRetina: true,
          emitters: {
            direction: "none",
            rate: {
              quantity: 5,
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
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
        }}
      />
      
      {/* Content with higher z-index */}
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 2 }}>
        <Grow in={true} timeout={800}>
          <Paper 
            elevation={6} 
            sx={{ 
              p: 4, 
              borderRadius: 4,
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #FDD835',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #FDD835 0%, #FFFFFF 50%, #FDD835 100%)',
              },
            }}
          >
            <Box sx={{ mb: 4 }}>
              <Typography 
                variant="h4" 
                textAlign="center" 
                gutterBottom
                sx={{
                  fontWeight: 700,
                  color: '#1B5E20',
                }}
              >
                Forgot Password
              </Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center">
                Reset your password securely
              </Typography>
            </Box>

            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel
                    StepIconProps={{
                      sx: {
                        '&.Mui-completed': { color: '#1B5E20' },
                        '&.Mui-active': { color: '#FDD835' },
                      }
                    }}
                  >
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            {error && (
              <Fade in={true}>
                <Alert 
                  severity="error" 
                  sx={{ mb: 3 }} 
                  onClose={() => setError("")}
                >
                  {error}
                </Alert>
              </Fade>
            )}

            {renderStepContent(activeStep)}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                onClick={handleBack}
                disabled={activeStep === 0}
                variant="outlined"
                startIcon={<ArrowBack />}
                sx={{ 
                  borderRadius: 2,
                  borderColor: '#1B5E20',
                  color: '#1B5E20',
                  '&:hover': {
                    borderColor: '#FDD835',
                    backgroundColor: 'rgba(27, 94, 32, 0.04)',
                  },
                }}
              >
                Back
              </Button>
              
              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  onClick={handleReset}
                  endIcon={<ArrowForward />}
                  sx={{
                    borderRadius: 2,
                    px: 4,
                    bgcolor: '#1B5E20',
                    '&:hover': {
                      bgcolor: '#2E7D32',
                      boxShadow: '0 4px 12px rgba(27, 94, 32, 0.4)',
                    },
                  }}
                >
                  Reset Password
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  endIcon={<ArrowForward />}
                  sx={{ 
                    borderRadius: 2, 
                    px: 4,
                    bgcolor: '#1B5E20',
                    '&:hover': {
                      bgcolor: '#2E7D32',
                      boxShadow: '0 4px 12px rgba(27, 94, 32, 0.4)',
                    },
                  }}
                >
                  Next
                </Button>
              )}
            </Box>

            <Box textAlign="center" mt={3}>
              <Typography variant="body2" color="text.secondary">
                Remember your password?{" "}
                <Link
                  component="button"
                  onClick={() => navigate("/")}
                  sx={{
                    fontWeight: 600,
                    color: '#1B5E20',
                    textDecoration: 'none',
                    '&:hover': {
                      color: '#FDD835',
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Sign in here
                </Link>
              </Typography>
            </Box>
          </Paper>
        </Grow>
      </Container>
    </Box>
  );
}

export default ForgotPassword;