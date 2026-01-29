const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  position: {
    type: String,
    required: true
  },
  wing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Wing',
    default: null // Optional for leadership members
  },
  image: {
    type: String,
    default: ''
  },
  isLead: {
    type: Boolean,
    default: false
  },
  isLeadership: {
    type: Boolean,
    default: false // True for overall society leadership
  },
  socialLinks: {
    instagram: { type: String, default: '' },
    facebook: { type: String, default: '' },
    linkedin: { type: String, default: '' }
  },
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TeamMember', teamMemberSchema);