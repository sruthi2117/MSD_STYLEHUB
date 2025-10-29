const express = require('express');
const Salon = require('../models/Salon');
const router = express.Router();

// Get all salons
router.get('/', async (req, res) => {
  try {
    const salons = await Salon.find();
    res.json(salons);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new salon
router.post('/', async (req, res) => {
  try {
    const salon = new Salon(req.body);
    const saved = await salon.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
