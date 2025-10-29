const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },     // Reference to User model
  salon: { type: mongoose.Schema.Types.ObjectId, ref: 'Salon', required: true },   // Reference to Salon model
  service: { type: String, required: true },                                       // Service booked
  date: { type: Date, required: true },                                            // Date and time of booking
  status: { type: String, default: 'Booked' }                                      // Booking status
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
