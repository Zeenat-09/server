const express = require('express')
const router = express.Router()
const Transaction = require('../models/Transaction')
const auth = require('../middleware/auth')

// Get all transactions for logged in user
router.get('/', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id })
      .sort({ date: -1 })
    res.json(transactions)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Add transaction
router.post('/', auth, async (req, res) => {
  try {
    const { type, amount, category, description, date } = req.body
    const transaction = new Transaction({
      user: req.user.id,
      type, amount, category, description, date
    })
    await transaction.save()
    res.json(transaction)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update transaction
router.put('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    res.json(transaction)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Delete transaction
router.delete('/:id', auth, async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id)
    res.json({ message: 'Transaction deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router