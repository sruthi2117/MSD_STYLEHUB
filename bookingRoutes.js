const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// Get all bookings
router.get('/', async (req, res) => {
  const bookings = await Booking.find().populate('user').populate('salon');
  res.json(bookings);
});

// Create a booking
router.post('/', async (req, res) => {
  const booking = new Booking(req.body);
  try {
    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get booking by ID
router.get('/:id', async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('user').populate('salon');
  if (!booking) return res.status(404).json({ error: 'Booking not found' });
  res.json(booking);
});

module.exports = router;
