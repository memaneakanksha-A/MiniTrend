import React, { useContext } from 'react';
import { Paper, Typography, Button, Switch, FormControlLabel, Divider } from '@mui/material';
import { ColorModeContext } from '../context/ThemeContext';

export default function Settings() {
  const { toggleColorMode } = useContext(ColorModeContext);
  const themeMode = localStorage.getItem('theme');

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Settings</Typography>
      <Typography variant="subtitle1">Customize your experience</Typography>
      <Divider sx={{ my: 2 }} />
      <FormControlLabel
        control={<Switch checked={themeMode === 'dark'} onChange={toggleColorMode} />}
        label="Dark Mode"
      />
    </Paper>
  );
}