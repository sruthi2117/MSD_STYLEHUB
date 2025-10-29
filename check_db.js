require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Salon = require('../models/Salon');
const Booking = require('../models/Booking');

async function main() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not set. Create a .env file or set the environment variable.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  const userCount = await User.countDocuments();
  const salonCount = await Salon.countDocuments();
  const bookingCount = await Booking.countDocuments();

  console.log(`Users: ${userCount}, Salons: ${salonCount}, Bookings: ${bookingCount}`);

  const sampleUsers = await User.find().limit(3).lean();
  const sampleSalons = await Salon.find().limit(3).lean();
  const sampleBookings = await Booking.find().limit(3).populate('user').populate('salon').lean();

  console.log('\nSample users:', sampleUsers);
  console.log('\nSample salons:', sampleSalons);
  console.log('\nSample bookings (populated):', sampleBookings);

  await mongoose.disconnect();
  process.exit(0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
