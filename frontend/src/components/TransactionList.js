import React, { useEffect, useState } from "react";
import API from "../api";
import { Button } from "@mui/material";

function TransactionList({ user }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get(`/transactions/${user.id}`)
      .then(res => setData(res.data));
  }, []);

  const del = async (id) => {
    await API.delete(`/transactions/${id}`);
    setData(data.filter(item => item.id !== id));
  };

  return (
    <>
      {data.map(item => (
        <div key={item.id}>
          {item.amount} - {item.category}
          <Button onClick={() => del(item.id)}>Delete</Button>
        </div>
      ))}
    </>
  );
}

export default TransactionList;