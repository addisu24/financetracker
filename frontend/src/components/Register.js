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
  Card,
  CardContent,
  Fade,
  Grow,
  Zoom,
} from "@mui/material";
import {
  Person,
  Email,
  Lock,
  LockOpen,
  QuestionAnswer,
  Visibility,
  VisibilityOff,
  ArrowForward,
  CheckCircle,
  Security,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API from "../api";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

function Register() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const securityQuestions = [
    "What is your mother's maiden name?",
    "What was your first school name?",
    "What is your favorite food?",
    "What city were you born in?",
    "What was your childhood nickname?",
    "What is the name of your first pet?",
    "What is your favorite book?",
  ];

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirm_password: "",
    security_question: "",
    security_answer: "",
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState({});

  const steps = ['Personal', 'Security', 'Review'];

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
    
    if (name === 'password') {
      calculatePasswordStrength(value);
    }
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    validateField(field);
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    setPasswordStrength(strength);
  };

  const getPasswordStrengthColor = () => {
    const colors = ['#f44336', '#ff9800', '#4caf50', '#2E7D32'];
    return colors[passwordStrength] || '#f44336';
  };

  const getPasswordStrengthText = () => {
    const texts = ['Weak', 'Fair', 'Good', 'Strong'];
    return texts[passwordStrength - 1] || 'Too weak';
  };

  const validateField = (field) => {
    const newErrors = { ...errors };
    
    switch(field) {
      case 'email':
        if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = "Invalid email format";
        }
        break;
      case 'password':
        if (formData.password && formData.password.length < 8) {
          newErrors.password = "Password must be at least 8 characters";
        }
        break;
      case 'confirm_password':
        if (formData.confirm_password && formData.confirm_password !== formData.password) {
          newErrors.confirm_password = "Passwords do not match";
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
      if (!formData.full_name) newErrors.full_name = "Full name is required";
      if (!formData.email) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
      if (!formData.password) newErrors.password = "Password is required";
      else if (formData.password.length < 8) newErrors.password = "Password must be at least 8 characters";
      if (!formData.confirm_password) newErrors.confirm_password = "Please confirm your password";
      else if (formData.confirm_password !== formData.password) {
        newErrors.confirm_password = "Passwords do not match";
      }
    } else if (step === 1) {
      if (!formData.security_question) newErrors.security_question = "Please select a security question";
      if (!formData.security_answer) newErrors.security_answer = "Security answer is required";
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

  const handleRegister = async () => {
    if (!validateStep(1)) return;

    setApiError("");
    setIsLoading(true);

    try {
      const { confirm_password, ...dataToSend } = formData;

      await API.post("/auth/register", dataToSend);
      
      // Show success message before redirect
      setTimeout(() => {
        navigate("/", { state: { registrationSuccess: true } });
      }, 1500);
      
    } catch (err) {
      setApiError(err.response?.data?.message || "Registration failed. Please try again.");
      setIsLoading(false);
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
                label="Full Name"
                name="full_name"
                size="small"
                margin="dense"
                value={formData.full_name}
                onChange={handleChange}
                onBlur={() => handleBlur('full_name')}
                error={touched.full_name && !!errors.full_name}
                helperText={touched.full_name && errors.full_name}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: '#2E7D32', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                sx={{ 
                  mb: 1.5,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': {
                      borderColor: '#FDD835',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2E7D32',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: '0.875rem',
                  },
                }}
              />

              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                size="small"
                margin="dense"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur('email')}
                error={touched.email && !!errors.email}
                helperText={touched.email && errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: '#2E7D32', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                sx={{ 
                  mb: 1.5,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': {
                      borderColor: '#FDD835',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2E7D32',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: '0.875rem',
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
                onBlur={() => handleBlur('password')}
                error={touched.password && !!errors.password}
                helperText={touched.password && errors.password}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: '#2E7D32', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                        {showPassword ? <VisibilityOff sx={{ color: '#2E7D32', fontSize: 20 }} /> : <Visibility sx={{ color: '#2E7D32', fontSize: 20 }} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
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
                  '& .MuiInputLabel-root': {
                    fontSize: '0.875rem',
                  },
                }}
              />

              {formData.password && (
                <Box sx={{ mt: 0.5, mb: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ flex: 1, height: 4, bgcolor: '#E0E0E0', borderRadius: 2 }}>
                      <Box
                        sx={{
                          width: `${(passwordStrength / 4) * 100}%`,
                          height: '100%',
                          bgcolor: getPasswordStrengthColor(),
                          borderRadius: 2,
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </Box>
                    <Typography variant="caption" sx={{ color: getPasswordStrengthColor(), fontWeight: 600, fontSize: '0.7rem' }}>
                      {getPasswordStrengthText()}
                    </Typography>
                  </Box>
                </Box>
              )}

              <TextField
                fullWidth
                label="Confirm Password"
                name="confirm_password"
                type={showConfirmPassword ? "text" : "password"}
                size="small"
                margin="dense"
                value={formData.confirm_password}
                onChange={handleChange}
                onBlur={() => handleBlur('confirm_password')}
                error={touched.confirm_password && !!errors.confirm_password}
                helperText={touched.confirm_password && errors.confirm_password}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOpen sx={{ color: '#2E7D32', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end" size="small">
                        {showConfirmPassword ? <VisibilityOff sx={{ color: '#2E7D32', fontSize: 20 }} /> : <Visibility sx={{ color: '#2E7D32', fontSize: 20 }} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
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
                  '& .MuiInputLabel-root': {
                    fontSize: '0.875rem',
                  },
                }}
              />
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
                size="small"
                margin="dense"
                value={formData.security_question}
                onChange={handleChange}
                onBlur={() => handleBlur('security_question')}
                error={touched.security_question && !!errors.security_question}
                helperText={touched.security_question && errors.security_question}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <QuestionAnswer sx={{ color: '#2E7D32', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                sx={{ 
                  mb: 1.5,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': {
                      borderColor: '#FDD835',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2E7D32',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: '0.875rem',
                  },
                }}
              >
                <MenuItem value="">
                  <em>Select a security question</em>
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
                size="small"
                margin="dense"
                value={formData.security_answer}
                onChange={handleChange}
                onBlur={() => handleBlur('security_answer')}
                error={touched.security_answer && !!errors.security_answer}
                helperText={touched.security_answer && errors.security_answer}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Security sx={{ color: '#2E7D32', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                placeholder="Enter your answer"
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
                  '& .MuiInputLabel-root': {
                    fontSize: '0.875rem',
                  },
                }}
              />
            </Box>
          </Fade>
        );

      case 2:
        return (
          <Zoom in={true}>
            <Card sx={{ 
              bgcolor: 'white', 
              color: '#2E7D32', 
              mt: 1,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              border: '1px solid #FDD835',
            }}>
              <CardContent sx={{ textAlign: 'center', py: 2, px: 2 }}>
                <CheckCircle sx={{ fontSize: 40, mb: 1, color: '#2E7D32' }} />
                <Typography variant="h6" gutterBottom sx={{ color: '#2E7D32', fontWeight: 600, fontSize: '1.1rem' }}>
                  Ready to join!
                </Typography>
                <Typography variant="caption" sx={{ mb: 2, color: '#666', display: 'block', fontSize: '0.7rem' }}>
                  Review your information
                </Typography>
                
                <Box sx={{ 
                  textAlign: 'left', 
                  bgcolor: '#f5f5f5', 
                  p: 1.5, 
                  borderRadius: 1.5,
                  border: '1px solid #2E7D32',
                }}>
                  <Typography variant="caption" gutterBottom sx={{ color: '#2E7D32', display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.7rem' }}>
                    <Person sx={{ fontSize: 14, color: '#FDD835' }} />
                    {formData.full_name || 'Not provided'}
                  </Typography>
                  <Typography variant="caption" gutterBottom sx={{ color: '#2E7D32', display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.7rem' }}>
                    <Email sx={{ fontSize: 14, color: '#FDD835' }} />
                    {formData.email || 'Not provided'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#2E7D32', display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.7rem' }}>
                    <QuestionAnswer sx={{ fontSize: 14, color: '#FDD835' }} />
                    {formData.security_question ? 'Question selected' : 'Not selected'}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Zoom>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      position: 'relative',
      bgcolor: '#1B5E20',
      overflow: 'hidden',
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
      <Container 
        maxWidth="xs" 
        sx={{ 
          position: 'relative', 
          zIndex: 2,
          py: 3,
        }}
      >
        <Grow in={true} timeout={800}>
          <Paper 
            elevation={6} 
            sx={{ 
              p: 3, 
              borderRadius: 3,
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
                height: '3px',
                background: 'linear-gradient(90deg, #FDD835 0%, #FFFFFF 50%, #FDD835 100%)',
              },
            }}
          >
            <Box sx={{ mb: 2.5 }}>
              <Typography 
                variant="h5" 
                textAlign="center" 
                gutterBottom
                sx={{
                  fontWeight: 700,
                  color: '#1B5E20',
                  fontSize: '1.5rem',
                }}
              >
                Create Account
              </Typography>
              <Typography variant="caption" color="text.secondary" textAlign="center" display="block" sx={{ fontSize: '0.7rem' }}>
                Join Ethio Telecom community
              </Typography>
            </Box>

            <Stepper activeStep={activeStep} sx={{ mb: 2.5 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel
                    StepIconProps={{
                      sx: {
                        '&.Mui-completed': { color: '#1B5E20' },
                        '&.Mui-active': { color: '#FDD835' },
                        '& .MuiStepIcon-text': { fontSize: '0.75rem' },
                      }
                    }}
                    sx={{
                      '& .MuiStepLabel-label': {
                        fontSize: '0.7rem',
                      },
                    }}
                  >
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            {apiError && (
              <Fade in={true}>
                <Alert 
                  severity="error" 
                  sx={{ mb: 2, py: 0, fontSize: '0.75rem' }} 
                  onClose={() => setApiError("")}
                >
                  {apiError}
                </Alert>
              </Fade>
            )}

            {renderStepContent(activeStep)}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2.5, gap: 1 }}>
              <Button
                onClick={handleBack}
                disabled={activeStep === 0}
                variant="outlined"
                size="small"
                sx={{ 
                  borderRadius: 2,
                  borderColor: '#1B5E20',
                  color: '#1B5E20',
                  fontSize: '0.8rem',
                  py: 0.5,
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
                  onClick={handleRegister}
                  disabled={isLoading}
                  size="small"
                  endIcon={isLoading ? null : <ArrowForward sx={{ fontSize: 16 }} />}
                  sx={{
                    borderRadius: 2,
                    px: 2.5,
                    py: 0.5,
                    fontSize: '0.8rem',
                    bgcolor: '#1B5E20',
                    '&:hover': {
                      bgcolor: '#2E7D32',
                      boxShadow: '0 4px 12px rgba(27, 94, 32, 0.4)',
                    },
                  }}
                >
                  {isLoading ? 'Creating...' : 'Register'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  size="small"
                  endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                  sx={{ 
                    borderRadius: 2, 
                    px: 2.5,
                    py: 0.5,
                    fontSize: '0.8rem',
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

            <Box textAlign="center" mt={2}>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                Already have an account?{" "}
                <Link
                  component="button"
                  onClick={() => navigate("/")}
                  sx={{
                    fontWeight: 600,
                    color: '#1B5E20',
                    textDecoration: 'none',
                    fontSize: '0.7rem',
                    '&:hover': {
                      color: '#FDD835',
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Sign in
                </Link>
              </Typography>
            </Box>
          </Paper>
        </Grow>
      </Container>
    </Box>
  );
}

export default Register;