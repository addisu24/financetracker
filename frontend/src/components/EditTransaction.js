import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";
import API from "../api";

function EditTransaction({ open, handleClose, transaction, refresh }) {
  const [formData, setFormData] = useState(transaction);

  const categories = ["Food", "Salary", "Transport", "Business", "Other"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    await API.put(`/transactions/${transaction.id}`, formData);
    refresh();
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth>
      <DialogTitle>Edit Transaction</DialogTitle>

      <DialogContent>
        <TextField
          label="Amount"
          name="amount"
          type="number"
          fullWidth
          sx={{ mt: 2 }}
          value={formData?.amount || ""}
          onChange={handleChange}
        />

        <TextField
          select
          label="Type"
          name="type"
          fullWidth
          sx={{ mt: 2 }}
          value={formData?.type || ""}
          onChange={handleChange}
        >
          <MenuItem value="income">Income</MenuItem>
          <MenuItem value="expense">Expense</MenuItem>
        </TextField>

        <TextField
          select
          label="Category"
          name="category"
          fullWidth
          sx={{ mt: 2 }}
          value={formData?.category || ""}
          onChange={handleChange}
        >
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Description"
          name="description"
          fullWidth
          sx={{ mt: 2 }}
          value={formData?.description || ""}
          onChange={handleChange}
        />

        <TextField
          label="Date"
          name="date"
          type="datetime-local"
          fullWidth
          sx={{ mt: 2 }}
          InputLabelProps={{ shrink: true }}
          value={formData?.date?.slice(0, 16) || ""}
          onChange={handleChange}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button variant="contained" onClick={handleUpdate}>
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditTransaction;