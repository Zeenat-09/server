const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: '#6366f1'
  },
  icon: {
    type: String,
    default: '💰'
  },
  budget: {
    type: Number,
    default: null
  }
}, { timestamps: true })

module.exports = mongoose.model('Category', categorySchema)