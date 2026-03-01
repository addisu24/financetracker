import { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
  Box,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  alpha,
  useTheme,
  Fade,
  Grow,
  Zoom,
  Collapse,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  AddCircleOutline,
  AttachMoney,
  Category,
  Description,
  Event,
  Savings,
  TrendingUp,
  TrendingDown,
  ExpandMore,
  ExpandLess,
} from "@mui/icons-material";
import API from "../api";

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(4),
  background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(theme.palette.background.paper, 0.98)} 100%)`,
  backdropFilter: "blur(10px)",
  borderRadius: theme.spacing(2),
  boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.08)}`,
  transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: `0 12px 48px ${alpha(theme.palette.common.black, 0.12)}`,
  },
}));

const FormPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.spacing(2),
  background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${theme.palette.background.paper} 100%)`,
  boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.15)}`,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    boxShadow: `0 12px 48px ${alpha(theme.palette.primary.main, 0.2)}`,
    border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiFilledInput-root": {
    borderRadius: theme.spacing(1.5),
    backgroundColor: alpha(theme.palette.primary.main, 0.02),
    transition: "all 0.2s ease-in-out",
    "&:hover": {
      backgroundColor: alpha(theme.palette.primary.main, 0.04),
      "&:not(.Mui-disabled):before": {
        borderBottomColor: theme.palette.primary.main,
      },
    },
    "&.Mui-focused": {
      backgroundColor: alpha(theme.palette.primary.main, 0.03),
      "&:after": {
        borderBottomColor: theme.palette.primary.main,
      },
    },
    "&:before, &:after": {
      borderBottomWidth: "2px",
    },
  },
  "& .MuiInputLabel-root": {
    fontWeight: 500,
    "&.Mui-focused": {
      color: theme.palette.primary.main,
    },
  },
  "& .MuiInputAdornment-root": {
    marginTop: "0 !important",
  },
}));

const AnimatedButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(1.5),
  padding: theme.spacing(1.5, 3),
  fontSize: "1.1rem",
  fontWeight: 600,
  textTransform: "none",
  background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.primary.light} 90%)`,
  boxShadow: `0 3px 15px ${alpha(theme.palette.primary.main, 0.3)}`,
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "scale(1.02)",
    boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
  },
  "&:active": {
    transform: "scale(0.98)",
  },
}));

const ToggleButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(1.5),
  padding: theme.spacing(1.5, 3),
  fontSize: "1.1rem",
  fontWeight: 600,
  textTransform: "none",
  border: `2px solid ${alpha(theme.palette.primary.main, 0.5)}`,
  color: theme.palette.primary.main,
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    borderColor: theme.palette.primary.main,
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
    transform: "translateY(-2px)",
  },
}));

const TypeChip = styled(Box)(({ theme, type }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  borderRadius: theme.spacing(3),
  backgroundColor: type === "income" 
    ? alpha(theme.palette.success.main, 0.1)
    : alpha(theme.palette.error.main, 0.1),
  color: type === "income" 
    ? theme.palette.success.main
    : theme.palette.error.main,
  border: `1px solid ${type === "income" 
    ? alpha(theme.palette.success.main, 0.2)
    : alpha(theme.palette.error.main, 0.2)}`,
}));

const SectionHeader = styled(Box)(({ theme, icon }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(3),
  paddingBottom: theme.spacing(1.5),
  borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
  "& svg": {
    fontSize: "2rem",
    color: theme.palette.primary.main,
  },
}));

const FieldWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2.5),
  "&:last-child": {
    marginBottom: 0,
  },
}));

function AddTransaction({ refresh }) {
  const theme = useTheme();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    amount: "",
    type: "income",
    category: "Food",
    description: "",
    date: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { value: "Food", icon: "🍔", color: "#FF6B6B" },
    { value: "Salary", icon: "💰", color: "#4ECDC4" },
    { value: "Transport", icon: "🚗", color: "#45B7D1" },
    { value: "Business", icon: "💼", color: "#96CEB4" },
    { value: "Other", icon: "📦", color: "#FFEAA7" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.amount) {
      newErrors.amount = "Amount is required";
    } else if (formData.amount <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }
    
    if (!formData.date) {
      newErrors.date = "Date is required";
    }
    
    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await API.post("/transactions", formData);
      
      // Show success feedback
      setFormData({
        amount: "",
        type: "income",
        category: "Food",
        description: "",
        date: "",
      });
      
      if (refresh) refresh();
      
      // You could add a success toast here
    } catch (error) {
      console.error("Error adding transaction:", error);
      // Handle error (show error toast)
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    // Clear form when hiding
    if (showForm) {
      setFormData({
        amount: "",
        type: "income",
        category: "Food",
        description: "",
        date: "",
      });
      setErrors({});
    }
  };

  return (
    <Fade in timeout={800}>
      <StyledPaper elevation={3}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: showForm ? 3 : 0 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Zoom in timeout={500}>
              <Box
                sx={{
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  borderRadius: "50%",
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AddCircleOutline color="primary" />
              </Box>
            </Zoom>
            <Typography 
              variant="h5" 
              gutterBottom 
              sx={{ 
                fontWeight: 700,
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
                mb: 0,
              }}
            >
              Add New Transaction
            </Typography>
          </Box>
          
          <ToggleButton
            variant="outlined"
            onClick={toggleForm}
            endIcon={showForm ? <ExpandLess /> : <ExpandMore />}
          >
            {showForm ? "Hide Form" : "Add Transaction"}
          </ToggleButton>
        </Box>

        <Collapse in={showForm} timeout={500}>
          <Box sx={{ mt: 3 }}>
            <Grow in={showForm} timeout={800}>
              <FormPaper elevation={4}>
                <SectionHeader>
                  <AddCircleOutline />
                  <Typography variant="h6" sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
                    Transaction Details
                  </Typography>
                </SectionHeader>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <FieldWrapper>
                      <StyledTextField
                        label="Amount"
                        name="amount"
                        type="number"
                        fullWidth
                        variant="filled"
                        value={formData.amount}
                        onChange={handleChange}
                        error={!!errors.amount}
                        helperText={errors.amount}
                        InputProps={{
                          startAdornment: (
                            <Box sx={{ mr: 1, display: "flex", alignItems: "center" }}>
                              <AttachMoney color="action" />
                            </Box>
                          ),
                        }}
                      />
                    </FieldWrapper>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FieldWrapper>
                      <FormControl fullWidth variant="filled">
                        <InputLabel>Type</InputLabel>
                        <Select
                          name="type"
                          value={formData.type}
                          onChange={handleChange}
                          label="Type"
                          sx={{ 
                            borderRadius: theme.spacing(1.5),
                            '&.MuiFilledInput-root': {
                              backgroundColor: alpha(theme.palette.primary.main, 0.02),
                            },
                          }}
                        >
                          <MenuItem value="income">
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <TrendingUp color="success" />
                              <span>Income</span>
                            </Box>
                          </MenuItem>
                          <MenuItem value="expense">
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <TrendingDown color="error" />
                              <span>Expense</span>
                            </Box>
                          </MenuItem>
                        </Select>
                      </FormControl>
                    </FieldWrapper>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FieldWrapper>
                      <FormControl fullWidth variant="filled">
                        <InputLabel>Category</InputLabel>
                        <Select
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          label="Category"
                          sx={{ 
                            borderRadius: theme.spacing(1.5),
                            '&.MuiFilledInput-root': {
                              backgroundColor: alpha(theme.palette.primary.main, 0.02),
                            },
                          }}
                          renderValue={(selected) => {
                            const category = categories.find(c => c.value === selected);
                            return (
                              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <span>{category?.icon}</span>
                                <span>{selected}</span>
                              </Box>
                            );
                          }}
                        >
                          {categories.map((cat) => (
                            <MenuItem key={cat.value} value={cat.value}>
                              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <span>{cat.icon}</span>
                                <span>{cat.value}</span>
                              </Box>
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </FieldWrapper>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FieldWrapper>
                      <StyledTextField
                        label="Date"
                        name="date"
                        type="datetime-local"
                        fullWidth
                        variant="filled"
                        InputLabelProps={{ shrink: true }}
                        value={formData.date}
                        onChange={handleChange}
                        error={!!errors.date}
                        helperText={errors.date}
                        InputProps={{
                          startAdornment: (
                            <Box sx={{ mr: 1, display: "flex", alignItems: "center" }}>
                              <Event color="action" />
                            </Box>
                          ),
                        }}
                      />
                    </FieldWrapper>
                  </Grid>

                  <Grid item xs={12}>
                    <FieldWrapper>
                      <StyledTextField
                        label="Description"
                        name="description"
                        fullWidth
                        variant="filled"
                        multiline
                        rows={3}
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter a description for this transaction..."
                        InputProps={{
                          startAdornment: (
                            <Box sx={{ mr: 1, mt: '6px', alignSelf: 'flex-start' }}>
                              <Description color="action" />
                            </Box>
                          ),
                        }}
                      />
                    </FieldWrapper>
                  </Grid>

                  <Grid item xs={12}>
                    <Box sx={{ 
                      display: "flex", 
                      gap: 2, 
                      alignItems: "center", 
                      justifyContent: "space-between",
                      mt: 2,
                      pt: 2,
                      borderTop: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                    }}>
                      <TypeChip type={formData.type}>
                        {formData.type === "income" ? <TrendingUp /> : <TrendingDown />}
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {formData.type === "income" ? "Income Transaction" : "Expense Transaction"}
                        </Typography>
                      </TypeChip>
                      
                      <AnimatedButton
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        startIcon={<AddCircleOutline />}
                        sx={{ minWidth: 200 }}
                      >
                        {isSubmitting ? "Adding..." : "Add Transaction"}
                      </AnimatedButton>
                    </Box>
                  </Grid>
                </Grid>
              </FormPaper>
            </Grow>
          </Box>
        </Collapse>
      </StyledPaper>
    </Fade>
  );
}

export default AddTransaction;