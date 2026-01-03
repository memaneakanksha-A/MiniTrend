import React, { useEffect, useState } from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import axios from 'axios';

export default function Analytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await axios.get('http://localhost:5000/api/products/analytics');
      setData(res.data);
    };
    fetchStats();
  }, []);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Most Viewed Products</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="views" fill="#1976d2" /></BarChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Category Trend</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="likes" stroke="#2e7d32" /></LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
  );
}