import React, { useEffect, useState } from "react";
import API from "../api";

function Summary({ user }) {
  const [summary, setSummary] = useState({});

  useEffect(() => {
    API.get(`/summary/${user.id}`)
      .then(res => setSummary(res.data));
  }, []);

  return (
    <div>
      <h3>Total Income: {summary.totalIncome}</h3>
      <h3>Total Expense: {summary.totalExpense}</h3>
      <h3>Balance: {summary.balance}</h3>
    </div>
  );
}

export default Summary;