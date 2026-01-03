const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: String,
    description: String,
    category: String,
    image: String,
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    // Analytics ke liye daily counts ka array
    dailyStats: [{
        date: { type: String }, // Format: YYYY-MM-DD
        views: { type: Number, default: 0 }
    }]
});

module.exports = mongoose.model('Product', productSchema);