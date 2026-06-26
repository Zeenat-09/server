const express = require('express')
const router = express.Router()
const SavingsGoal = require('../models/SavingsGoal')
const auth = require('../middleware/auth')

// Get all goals
router.get('/', auth, async (req, res) => {
  try {
    const goals = await SavingsGoal.find({ user: req.user.id })
    res.json(goals)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Add goal
router.post('/', auth, async (req, res) => {
  try {
    const { name, targetAmount, deadline, icon, color } = req.body
    const goal = new SavingsGoal({
      user: req.user.id,
      name, targetAmount, deadline, icon, color
    })
    await goal.save()
    res.json(goal)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Add money to goal
router.put('/:id/add', auth, async (req, res) => {
  try {
    const { amount } = req.body
    const goal = await SavingsGoal.findById(req.params.id)
    goal.savedAmount += parseFloat(amount)
    if (goal.savedAmount >= goal.targetAmount) {
      goal.completed = true
    }
    await goal.save()
    res.json(goal)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Delete goal
router.delete('/:id', auth, async (req, res) => {
  try {
    await SavingsGoal.findByIdAndDelete(req.params.id)
    res.json({ message: 'Goal deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router