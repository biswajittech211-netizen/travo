const mongoose = require('mongoose');

const travelOptionSchema = new mongoose.Schema({
  mode: {
    type: String,
    required: true,
    enum: ['bus', 'train', 'flight', 'cab', 'car_rental']
  },
  provider: {
    type: String,
    required: true
  },
  source: {
    type: String,
    required: true,
    index: true
  },
  destination: {
    type: String,
    required: true,
    index: true
  },
  departureTime: {
    type: String, // HH:MM (24-hour format)
    required: true
  },
  arrivalTime: {
    type: String, // HH:MM (24-hour format)
    required: true
  },
  duration: {
    type: String, // e.g., "7h 30m"
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 4.0
  },
  bookingUrl: {
    type: String,
    required: true
  },
  available: {
    type: Boolean,
    default: true
  },
  seatsAvailable: {
    type: Number,
    default: 10
  },
  details: {
    // Bus details
    ac: { type: Boolean },
    sleeper: { type: Boolean },
    busType: { type: String },

    // Train details
    trainName: { type: String },
    trainNumber: { type: String },
    classOptions: [{ type: String }], // ["SL", "3A", "2A", "1A", "CC"]
    fares: { type: Map, of: Number },  // e.g. { "SL": 350, "3A": 900 }

    // Flight details
    airline: { type: String },
    flightNumber: { type: String },
    stops: { type: Number, default: 0 },
    baggageCabin: { type: String, default: "7 Kgs" },
    baggageCheckin: { type: String, default: "15 Kgs" },

    // Cab / Taxi details
    vehicleCategory: { type: String }, // "Economy", "Sedan", "SUV", "Premium"
    carModel: { type: String },
    includedKm: { type: Number },
    fuelType: { type: String },

    // Car Rental details
    transmission: { type: String }, // "Manual", "Automatic"
    seatingCapacity: { type: Number },
    deposit: { type: Number }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('TravelOption', travelOptionSchema);
