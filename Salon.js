const mongoose = require('mongoose');
const SalonSchema = new mongoose.Schema({
  name: String,
  address: String,
  services: [String],
  rating: Number
});
module.exports = mongoose.model('Salon', SalonSchema);
