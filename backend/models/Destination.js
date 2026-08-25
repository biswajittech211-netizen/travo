const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  code: {
    type: String,
    uppercase: true
  },
  imageUrl: String,
  gradient: String, // CSS gradient code for beautiful custom backgrounds
  description: String,
  popular: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Destination', destinationSchema);
