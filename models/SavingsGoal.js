const mongoose = require('mongoose')

const savingsGoalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  targetAmount: {
    type: Number,
    required: true
  },
  savedAmount: {
    type: Number,
    default: 0
  },
  deadline: {
    type: Date,
    default: null
  },
  icon: {
    type: String,
    default: '🎯'
  },
  color: {
    type: String,
    default: '#6366f1'
  },
  completed: {
    type: Boolean,
    default: false
  }
}, { timestamps: true })

module.exports = mongoose.model('SavingsGoal', savingsGoalSchema)