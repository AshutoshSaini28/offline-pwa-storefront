const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const products = require('./routes/products');
const orders = require('./routes/orders');
const cartRoutes = require('./routes/cart');


const app = express();

// Security and JSON setup
app.use(helmet());
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

// Routes
app.use('/api/products', products);
app.use('/api/orders', orders);
app.use('/api/cart', cartRoutes)


// Health check route
app.get('/health', (req, res) => res.json({ ok: true }));

module.exports = app;
