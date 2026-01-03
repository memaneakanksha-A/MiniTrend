import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, Link } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      alert("Login Successful!");
      navigate('/');
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
      <Paper sx={{ p: 4, width: '100%', maxWidth: 400 }}>
        <Typography variant="h5" gutterBottom>Login</Typography>
        <form onSubmit={handleSubmit}>
          <TextField fullWidth label="Email" margin="normal" onChange={(e) => setFormData({...formData, email: e.target.value})} />
          <TextField fullWidth label="Password" type="password" margin="normal" onChange={(e) => setFormData({...formData, password: e.target.value})} />
          <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>Login</Button>
        </form>
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Link href="/forgot-password" variant="body2">Forgot Password?</Link>
          <br />
          <Link href="/signup" variant="body2">Don't have an account? Signup</Link>
        </Box>
      </Paper>
    </Box>
  );
}