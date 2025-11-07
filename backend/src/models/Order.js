const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  clientOrderId: { type: String, index: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      qty: Number,
      priceAtPurchase: Number
    }
  ],
  total: Number,
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
