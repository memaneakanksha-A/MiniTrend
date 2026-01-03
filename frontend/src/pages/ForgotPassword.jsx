import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, Container } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleForgot = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
      // Demo purpose ke liye token alert mein dikha rahe hain
      alert("Reset Link Generated! Check console for Token.");
      console.log("Reset Token:", res.data.token);
      
      // Reset page par redirect (Real app mein email par link jata hai)
      navigate(`/reset-password/${res.data.token}`);
    } catch (err) {
      alert(err.response?.data?.message || "User not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <Paper sx={{ p: 4, width: '100%', borderRadius: 3, boxShadow: 3 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom align="center">
            Reset Password
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
            Enter your email and we'll send you a link to reset your password.
          </Typography>
          
          <form onSubmit={handleForgot}>
            <TextField 
              fullWidth 
              label="Email Address" 
              type="email"
              margin="normal" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
            />
            <Button 
              fullWidth 
              variant="contained" 
              type="submit" 
              disabled={loading}
              sx={{ mt: 3, py: 1.2 }}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>

          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Button color="inherit" size="small" onClick={() => navigate('/login')}>
              Back to Login
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}