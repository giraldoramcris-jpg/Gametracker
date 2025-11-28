const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  gameId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Game',
    required: true
  },
  rating: { type: Number, min: 1, max: 5, required: true },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now }
}, {
  timestamps: true
});

module.exports = mongoose.model('Review', reviewSchema);
