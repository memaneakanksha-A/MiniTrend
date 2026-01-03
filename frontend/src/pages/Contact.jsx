import React from 'react';
import { Container, Typography, TextField, Button, Paper, Box, Stack } from '@mui/material';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent! We will get back to you soon.");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold" align="center">
          Contact Us
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
          Have questions? Send us a message and we'll respond within 24 hours.
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <TextField label="Full Name" variant="outlined" fullWidth required />
            <TextField label="Email Address" type="email" variant="outlined" fullWidth required />
            <TextField 
              label="How can we help?" 
              multiline 
              rows={4} 
              variant="outlined" 
              fullWidth 
              required 
            />
            <Button 
              type="submit" 
              variant="contained" 
              size="large" 
              fullWidth 
              sx={{ py: 1.5, fontWeight: 'bold' }}
            >
              Send Message
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}