import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, Link, Container } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/signup', formData);
      alert("Signup Successful! Please Login.");
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper sx={{ p: 4, mt: 8, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom align="center" fontWeight="bold">Create Account</Typography>
        <form onSubmit={handleSubmit}>
          <TextField fullWidth label="Full Name" margin="normal" required
            onChange={(e) => setFormData({...formData, name: e.target.value})} />
          <TextField fullWidth label="Email" margin="normal" required type="email"
            onChange={(e) => setFormData({...formData, email: e.target.value})} />
          <TextField fullWidth label="Password" type="password" margin="normal" required
            onChange={(e) => setFormData({...formData, password: e.target.value})} />
          <Button fullWidth variant="contained" type="submit" sx={{ mt: 3, py: 1.2 }}>Sign Up</Button>
        </form>
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="body2">
            Already have an account? <Link href="/login" sx={{ cursor: 'pointer' }}>Login</Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}