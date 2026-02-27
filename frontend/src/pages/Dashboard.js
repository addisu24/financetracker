import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import Summary from '../components/Summary';
import { getTransactions, createTransaction, updateTransaction, deleteTransaction, getSummary } from '../services/api';

const Dashboard = ({ token, username, logout }) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({});
  const [editing, setEditing] = useState(null);

  const fetchData = async () => {
    const tx = await getTransactions(token);
    setTransactions(tx.data);
    const sum = await getSummary(token);
    setSummary(sum.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleAdd = async (data) => {
    if (editing) {
      await updateTransaction(editing.id, data, token);
      setEditing(null);
    } else {
      await createTransaction(data, token);
    }
    fetchData();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this transaction?')) {
      await deleteTransaction(id, token);
      fetchData();
    }
  };

  const handleEdit = (tx) => setEditing(tx);

  return (
    <div>
      <Navbar username={username} logout={logout} />
      <div className="dashboard">
        <TransactionForm onSubmit={handleAdd} transaction={editing} />
        <Summary summary={summary} />
        <TransactionList transactions={transactions} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  );
};

export default Dashboard;