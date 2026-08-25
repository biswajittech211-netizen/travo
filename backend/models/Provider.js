const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  logo: {
    type: String, // SVG path or CSS class name
    default: ''
  },
  websiteUrl: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 4.0
  },
  description: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Provider', providerSchema);
