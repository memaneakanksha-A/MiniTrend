import React, { useEffect, useState } from 'react';
import { 
  Grid, Card, CardContent, CardMedia, Typography, 
  Button, Box, Divider, Container 
} from "@mui/material";
import { Favorite, Visibility } from "@mui/icons-material";
import axios from "axios";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  const handleView = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/products/view/${id}`);
      fetchProducts(); // Refresh counts after view
    } catch (err) {
      console.error("Error updating view", err);
    }
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
        🔥 Trending Products
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, textAlign: 'center', color: 'text.secondary' }}>
        Analyze what's popular right now.
      </Typography>
      
      <Grid container spacing={4}>
        {products.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <Card sx={{ 
              borderRadius: 4, 
              transition: 'transform 0.2s, box-shadow 0.2s', 
              '&:hover': { 
                transform: 'scale(1.02)',
                boxShadow: 10 
              } 
            }}>
              <CardMedia 
                component="img" 
                height="220" 
                image={item.image || 'https://via.placeholder.com/300x220?text=No+Image'} 
                alt={item.title} 
              />
              <CardContent>
                <Typography variant="h6" noWrap>{item.title}</Typography>
                <Typography variant="caption" color="primary" sx={{ fontWeight: 'bold' }}>
                  {item.category.toUpperCase()}
                </Typography>

                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Visibility fontSize="small" color="action" />
                    <Typography variant="body2">{item.views}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Favorite fontSize="small" color="error" />
                    <Typography variant="body2">{item.likes}</Typography>
                  </Box>
                </Box>

                <Button 
                  fullWidth 
                  variant="contained" 
                  disableElevation
                  onClick={() => handleView(item._id)}
                  sx={{ borderRadius: 2 }}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}