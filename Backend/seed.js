const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI);

const dummyData = [
  { title: "Gaming Laptop", category: "Electronics", views: 150, likes: 45, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302" },
  { title: "Wireless Buds", category: "Electronics", views: 280, likes: 90, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df" },
  { title: "Coffee Maker", category: "Home App", views: 95, likes: 20, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6" }
];

const seedDB = async () => {
  await Product.deleteMany({});
  await Product.insertMany(dummyData);
  console.log("Database Seeded!");
  process.exit();
};

seedDB();