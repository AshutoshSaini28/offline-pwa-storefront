const express = require('express')
const router = express.Router()

let cart = [] // Temporary in-memory cart

// 🛒 Add to Cart
router.post('/add', (req, res) => {
  const { id, name, price } = req.body
  if (!id || !name || !price) {
    return res.status(400).json({ success: false, message: 'Missing fields' })
  }
  cart.push({ id, name, price })
  console.log('🛒 Added to cart:', req.body)
  res.json({ success: true, cart })
})

// ❌ Remove from Cart
router.post('/remove', (req, res) => {
  const { id } = req.body
  if (!id) {
    return res.status(400).json({ success: false, message: 'Missing product ID' })
  }
  cart = cart.filter((item) => item.id !== id)
  console.log('❌ Removed from cart:', id)
  res.json({ success: true, cart })
})

// 🧾 Get Cart (optional endpoint for testing)
router.get('/', (req, res) => {
  res.json({ success: true, cart })
})

module.exports = router
