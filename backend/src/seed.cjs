const mongoose = require('mongoose')
const dotenv = require('dotenv')
const Product = require('./models/Product.js')
const { connectDB } = require('./config.js')

dotenv.config()

const seedProducts = [
  {
    name: 'Wireless Mouse',
    price: 499,
    category: 'Electronics',
    description: 'Smooth, lag-free wireless mouse with ergonomic design',
    image: 'https://via.placeholder.com/200x150.png?text=Mouse'
  },
  {
    name: 'Bluetooth Headphones',
    price: 1499,
    category: 'Electronics',
    description: 'Noise cancelling over-ear headphones',
    image: 'https://via.placeholder.com/200x150.png?text=Headphones'
  },
  {
    name: 'Smart Watch',
    price: 1999,
    category: 'Wearables',
    description: 'Track fitness, heart rate, and notifications',
    image: 'https://via.placeholder.com/200x150.png?text=Smartwatch'
  },
  {
    name: 'Laptop Stand',
    price: 799,
    category: 'Accessories',
    description: 'Aluminum adjustable laptop stand for better posture',
    image: 'https://via.placeholder.com/200x150.png?text=Laptop+Stand'
  }
]

async function seedDB() {
  try {
    await connectDB()
    await Product.deleteMany()
    await Product.insertMany(seedProducts)
    console.log('✅ Sample products added successfully!')
    process.exit()
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedDB()
