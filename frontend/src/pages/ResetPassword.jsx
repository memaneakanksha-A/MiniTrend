import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, Container } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/auth/reset-password/${token}`, { password });
      alert("Password updated successfully!");
      navigate('/login');
    } catch (err) {
      alert("Link expired or invalid");
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper sx={{ p: 4, mt: 10, borderRadius: 3 }}>
        <Typography variant="h5" align="center" fontWeight="bold">New Password</Typography>
        <form onSubmit={handleReset}>
          <TextField 
            fullWidth label="Enter New Password" type="password" margin="normal" required
            onChange={(e) => setPassword(e.target.value)} 
          />
          <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>Update Password</Button>
        </form>
      </Paper>
    </Container>
  );
}