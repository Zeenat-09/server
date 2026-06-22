const express = require('express')
const router = express.Router()
const Category = require('../models/Category')
const auth = require('../middleware/auth')

// Get all categories for logged in user
router.get('/', auth, async (req, res) => {
  try {
    const categories = await Category.find({ user: req.user.id })
    res.json(categories)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Add category
router.post('/', auth, async (req, res) => {
  try {
    const { name, color, icon, budget } = req.body
    const category = new Category({
      user: req.user.id,
      name, color, icon, budget
    })
    await category.save()
    res.json(category)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update category
router.put('/:id', auth, async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    res.json(category)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Delete category
router.delete('/:id', auth, async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id)
    res.json({ message: 'Category deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router