import React, { useState } from "react";
import { TextField, Button, Paper, Box } from "@mui/material";
import api from "../api";

function Profile({ setUserId }) {
  const [username, setUsername] = useState("");

  const createUser = async () => {
    const res = await api.post("/users", { username });
    setUserId(res.data.id);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <TextField
        fullWidth
        label="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <Box mt={2}>
        <Button variant="contained" fullWidth onClick={createUser}>
          Create Profile
        </Button>
      </Box>
    </Paper>
  );
}

export default Profile;