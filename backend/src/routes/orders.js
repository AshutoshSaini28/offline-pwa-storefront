const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const router = express.Router();

// Create an order
router.post('/', async (req, res) => {
  const { clientOrderId, items = [] } = req.body;

  const productIds = items.map(i => i.productId);
  const products = await Product.find({ _id: { $in: productIds } });
  const productMap = new Map(products.map(p => [p._id.toString(), p]));

  let total = 0;
  const orderItems = [];

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product) return res.status(400).json({ message: 'Product not found' });
    if (product.stock < item.qty)
      return res.status(409).json({ message: `${product.name} is out of stock` });

    orderItems.push({
      product: product._id,
      qty: item.qty,
      priceAtPurchase: product.price
    });
    total += product.price * item.qty;
  }

  const order = new Order({
    clientOrderId,
    items: orderItems,
    total,
    status: 'confirmed'
  });
  await order.save();

  res.json({ id: order._id, total, status: order.status });
});

module.exports = router;
