const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: { type: String, required: true },
  platform: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['playing', 'completed', 'pending'],
    default: 'playing'
  },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  hoursPlayed: { type: Number, default: 0 },
  coverImage: String,
  releaseDate: Date,
  review: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Game', gameSchema);