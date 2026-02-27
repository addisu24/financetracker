import React, { useState } from "react";
import { TextField, Button, MenuItem } from "@mui/material";
import API from "../api";

function TransactionForm({ user }) {
  const [form, setForm] = useState({
    amount: "",
    type: "income",
    category: "",
    description: "",
    date: ""
  });

  const submit = async () => {
    await API.post("/transactions", { ...form, user_id: user.id });
    window.location.reload();
  };

  return (
    <>
      <TextField label="Amount" fullWidth onChange={e => setForm({...form, amount:e.target.value})}/>
      <TextField select label="Type" fullWidth onChange={e => setForm({...form, type:e.target.value})}>
        <MenuItem value="income">Income</MenuItem>
        <MenuItem value="expense">Expense</MenuItem>
      </TextField>
      <TextField label="Category" fullWidth onChange={e => setForm({...form, category:e.target.value})}/>
      <TextField label="Description" fullWidth onChange={e => setForm({...form, description:e.target.value})}/>
      <TextField type="date" fullWidth onChange={e => setForm({...form, date:e.target.value})}/>
      <Button variant="contained" onClick={submit}>Add</Button>
    </>
  );
}

export default TransactionForm;