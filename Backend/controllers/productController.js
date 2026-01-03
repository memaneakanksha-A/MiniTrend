const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ views: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAnalytics = async (req, res) => {
    try {
        // Top 5 products by views for the Bar Chart
        const products = await Product.find().sort({ views: -1 }).limit(5);
        const chartData = products.map(p => ({
            name: p.title,
            views: p.views,
            likes: p.likes,
            category: p.category
        }));
        res.json(chartData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};