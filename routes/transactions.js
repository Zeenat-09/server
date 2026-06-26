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

// Process recurring transactions
router.post('/process-recurring', auth, async (req, res) => {
  try {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const recurringTransactions = await Transaction.find({
      user: req.user.id,
      isRecurring: true,
      nextDueDate: { $lte: today }
    })

    const newTransactions = []

    for (const t of recurringTransactions) {
      // Create new transaction
      const newTransaction = new Transaction({
        user: req.user.id,
        type: t.type,
        amount: t.amount,
        category: t.category,
        description: t.description,
        date: today,
        isRecurring: false,
        parentTransaction: t._id
      })
      await newTransaction.save()
      newTransactions.push(newTransaction)

      // Calculate next due date
      const nextDate = new Date(t.nextDueDate)
      if (t.recurringFrequency === 'daily') nextDate.setDate(nextDate.getDate() + 1)
      else if (t.recurringFrequency === 'weekly') nextDate.setDate(nextDate.getDate() + 7)
      else if (t.recurringFrequency === 'monthly') nextDate.setMonth(nextDate.getMonth() + 1)
      else if (t.recurringFrequency === 'yearly') nextDate.setFullYear(nextDate.getFullYear() + 1)

      // Update next due date
      await Transaction.findByIdAndUpdate(t._id, { nextDueDate: nextDate })
    }

    res.json({ processed: newTransactions.length, transactions: newTransactions })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router