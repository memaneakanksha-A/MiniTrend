const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all products
router.get('/', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// Update View Count & Daily Stats (Dynamic Analytics)
router.post('/view/:id', async (req, res) => {
    const date = new Date().toISOString().split('T')[0];
    const product = await Product.findById(req.params.id);
    
    product.views += 1;
    
    // Check if date entry exists in dailyStats
    const dayStat = product.dailyStats.find(d => d.date === date);
    if(dayStat) {
        dayStat.views += 1;
    } else {
        product.dailyStats.push({ date, views: 1 });
    }
    
    await product.save();
    res.json(product);
});

// Analytics Route for Graphs
router.get('/analytics', async (req, res) => {
    const products = await Product.find().sort({ views: -1 }).limit(5);
    // Formatting data for Recharts frontend
    const chartData = products.map(p => ({
        name: p.title,
        views: p.views,
        likes: p.likes
    }));
    res.json(chartData);
});

module.exports = router;