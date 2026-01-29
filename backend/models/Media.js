const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
  file: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Image', 'Video']
  },
  fileType: {
    type: String,
    required: true,
    enum: ['image', 'video']
  },
  description: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Media', mediaSchema);