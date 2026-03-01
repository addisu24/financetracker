// AddTransactionForm.js
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  ToggleButton,
  ToggleButtonGroup,
  InputAdornment,
  CircularProgress,
  Alert,
  Paper,
  Avatar,
  Chip
} from "@mui/material";
import {
  Add as AddIcon,
  Cancel,
  Save,
  TrendingUp,
  TrendingDown,
  Fastfood as FoodIcon,
  DirectionsCar as TransportIcon,
  ShoppingCart as ShoppingIcon,
  Movie as EntertainmentIcon,
  Receipt as ReceiptIcon,
  AttachMoney as MoneyIcon,
  BusinessCenter as BusinessIcon,
  School as EducationIcon,
  LocalHospital as HealthIcon,
  Home as HomeIcon,
  Savings as SavingsIcon,
  Category as CategoryIcon,
  Info as InfoIcon
} from '@mui/icons-material';

function AddTransactionForm({ open, onClose, onSave, categories = [], loading }) {
  const [formData, setFormData] = useState({
    type: 'expense',
    category: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  // Default categories
  const defaultCategories = [
    { id: 1, name: 'Food', type: 'expense', color: '#FF5722', icon: 'Food' },
    { id: 2, name: 'Transport', type: 'expense', color: '#2196F3', icon: 'Transport' },
    { id: 3, name: 'Shopping', type: 'expense', color: '#9C27B0', icon: 'Shopping' },
    { id: 4, name: 'Entertainment', type: 'expense', color: '#FF9800', icon: 'Entertainment' },
    { id: 5, name: 'Bills', type: 'expense', color: '#F44336', icon: 'Receipt' },
    { id: 6, name: 'Salary', type: 'income', color: '#4CAF50', icon: 'Money' },
    { id: 7, name: 'Business', type: 'income', color: '#009688', icon: 'Business' },
    { id: 8, name: 'Education', type: 'expense', color: '#3F51B5', icon: 'Education' },
    { id: 9, name: 'Health', type: 'expense', color: '#E91E63', icon: 'Health' },
    { id: 10, name: 'Housing', type: 'expense', color: '#795548', icon: 'Home' },
    { id: 11, name: 'Savings', type: 'income', color: '#00BCD4', icon: 'Savings' },
    { id: 12, name: 'Other', type: 'both', color: '#9E9E9E', icon: 'Other' },
  ];

  const getIcon = (iconName) => {
    switch(iconName) {
      case 'Food': return <FoodIcon />;
      case 'Transport': return <TransportIcon />;
      case 'Shopping': return <ShoppingIcon />;
      case 'Entertainment': return <EntertainmentIcon />;
      case 'Receipt': return <ReceiptIcon />;
      case 'Money': return <MoneyIcon />;
      case 'Business': return <BusinessIcon />;
      case 'Education': return <EducationIcon />;
      case 'Health': return <HealthIcon />;
      case 'Home': return <HomeIcon />;
      case 'Savings': return <SavingsIcon />;
      default: return <CategoryIcon />;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }
    
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else {
      const numAmount = Number(formData.amount);
      if (isNaN(numAmount) || numAmount <= 0) {
        newErrors.amount = 'Amount must be a positive number';
      }
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    // Prepare data exactly as backend expects
    const transactionData = {
      type: formData.type,
      category: formData.category,
      amount: Number(formData.amount),
      date: formData.date,
      description: formData.description || null,
    };

    console.log('Submitting transaction:', transactionData);
    await onSave(transactionData);
    
    // Reset form
    setFormData({
      type: 'expense',
      category: '',
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
    });
  };

  // Use categories from props or defaults
  const displayCategories = (categories && categories.length > 0) ? categories : defaultCategories;
  
  // Filter categories based on transaction type
  const filteredCategories = displayCategories.filter(c => 
    c.type === 'both' || c.type === formData.type
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            <AddIcon color="primary" />
            <Typography variant="h6">Add New Transaction</Typography>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Transaction Type */}
            <Grid item xs={12}>
              <ToggleButtonGroup
                value={formData.type}
                exclusive
                onChange={(e, v) => v && setFormData(prev => ({ ...prev, type: v, category: '' }))}
                fullWidth
                size="large"
              >
                <ToggleButton 
                  value="income"
                  sx={{
                    '&.Mui-selected': {
                      bgcolor: 'success.main',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'success.dark',
                      }
                    }
                  }}
                >
                  <TrendingUp sx={{ mr: 1 }} /> Income
                </ToggleButton>
                <ToggleButton 
                  value="expense"
                  sx={{
                    '&.Mui-selected': {
                      bgcolor: 'error.main',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'error.dark',
                      }
                    }
                  }}
                >
                  <TrendingDown sx={{ mr: 1 }} /> Expense
                </ToggleButton>
              </ToggleButtonGroup>
            </Grid>

            {/* Category Select */}
            <Grid item xs={12}>
              <FormControl fullWidth error={!!errors.category}>
                <InputLabel id="category-label">Category *</InputLabel>
                <Select
                  labelId="category-label"
                  value={formData.category}
                  label="Category *"
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  renderValue={(selected) => {
                    const category = filteredCategories.find(c => c.name === selected);
                    return (
                      <Box display="flex" alignItems="center" gap={1}>
                        <Avatar sx={{ width: 24, height: 24, bgcolor: category?.color || '#9E9E9E' }}>
                          {getIcon(category?.icon || 'Other')}
                        </Avatar>
                        {selected}
                      </Box>
                    );
                  }}
                >
                  <MenuItem value="">
                    <em>Select a category</em>
                  </MenuItem>
                  {filteredCategories.map((cat) => (
                    <MenuItem key={cat.id} value={cat.name}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Avatar sx={{ width: 24, height: 24, bgcolor: cat.color }}>
                          {getIcon(cat.icon)}
                        </Avatar>
                        {cat.name}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
                {errors.category && <FormHelperText>{errors.category}</FormHelperText>}
              </FormControl>
            </Grid>

            {/* Amount */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Amount"
                name="amount"
                type="number"
                value={formData.amount}
                onChange={handleChange}
                error={!!errors.amount}
                helperText={errors.amount}
                required
                InputProps={{
                  startAdornment: <InputAdornment position="start">ETB</InputAdornment>,
                  inputProps: { min: 0.01, step: 0.01 }
                }}
              />
            </Grid>

            {/* Date */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                error={!!errors.date}
                helperText={errors.date}
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            {/* Description */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description (Optional)"
                name="description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={2}
                placeholder="Enter additional details..."
              />
            </Grid>

            {/* Popular Categories Quick Select */}
            <Grid item xs={12}>
              <Paper variant="outlined" sx={{ p: 2, bgcolor: '#f5f5f5' }}>
                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                  <InfoIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                  Popular categories:
                </Typography>
                <Box display="flex" gap={1} flexWrap="wrap">
                  {filteredCategories.slice(0, 6).map((cat) => (
                    <Chip
                      key={cat.id}
                      icon={getIcon(cat.icon)}
                      label={cat.name}
                      size="small"
                      onClick={() => setFormData(prev => ({ ...prev, category: cat.name }))}
                      sx={{
                        bgcolor: formData.category === cat.name ? cat.color : 'transparent',
                        color: formData.category === cat.name ? 'white' : 'inherit',
                        '&:hover': {
                          bgcolor: cat.color,
                          color: 'white',
                        }
                      }}
                    />
                  ))}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button onClick={onClose} startIcon={<Cancel />}>
            Cancel
          </Button>
          <Button 
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : <Save />}
            sx={{
              bgcolor: formData.type === 'income' ? 'success.main' : 'error.main',
              '&:hover': {
                bgcolor: formData.type === 'income' ? 'success.dark' : 'error.dark',
              }
            }}
          >
            {loading ? 'Saving...' : `Add ${formData.type === 'income' ? 'Income' : 'Expense'}`}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default AddTransactionForm;