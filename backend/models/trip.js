const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
  name: String,
  img: String,
  date: Date,
  agencedevoyage: String,
  prix: Number,
  description: String,
  program: String,
});

module.exports = mongoose.model("Trip", tripSchema);