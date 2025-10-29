const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Import routes (to be created)
const salonRoutes = require('./routes/salonRoutes');
const userRoutes = require('./routes/userRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

// Use routes
app.use('/salons', salonRoutes);
app.use('/users', userRoutes);
app.use('/bookings', bookingRoutes);

// Root route — place this BEFORE app.listen!
app.get("/", (req, res) => {
  res.send("🚀 StyleHub Backend is running...");
});

// MongoDB connection and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(5000, () => console.log('Server running on 5000')))
  .catch(err => console.error(err));
