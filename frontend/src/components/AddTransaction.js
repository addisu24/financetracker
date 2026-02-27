import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, MenuItem, Button, DialogActions } from '@mui/material';
import API from '../api';

const AddTransaction = ({ open, handleClose, refreshData }) => {
    const [formData, setFormData] = useState({
        amount: '', type: 'expense', category: '', description: '', date: new Date().toISOString().slice(0, 16)
    });

    const handleSubmit = async () => {
        await API.post('/transactions', formData);
        refreshData();
        handleClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
            <DialogTitle>New Transaction</DialogTitle>
            <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
                <TextField label="Amount" type="number" fullWidth onChange={(e) => setFormData({...formData, amount: e.target.value})} />
                <TextField select label="Type" value={formData.type} fullWidth onChange={(e) => setFormData({...formData, type: e.target.value})}>
                    <MenuItem value="income">Income</MenuItem>
                    <MenuItem value="expense">Expense</MenuItem>
                </TextField>
                <TextField label="Category" fullWidth onChange={(e) => setFormData({...formData, category: e.target.value})} />
                <TextField label="Description" fullWidth onChange={(e) => setFormData({...formData, description: e.target.value})} />
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button onClick={handleSubmit} variant="contained">Save</Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddTransaction;