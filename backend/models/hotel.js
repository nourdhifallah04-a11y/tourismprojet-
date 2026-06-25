const mongoose = require('mongoose');

const HotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
  stars: { type: Number, min: 1, max: 5 },
  pricePerNight: Number,
  description: String,
  image: String,
  amenities: [String] // ex: ["Piscine", "WiFi", "Spa"]
});

module.exports = mongoose.model('Hotel', HotelSchema);