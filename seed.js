require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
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

  // Create sample user
  let user = await User.findOne({ email: 'alice@example.com' });
  if (!user) {
    const hashed = await bcrypt.hash('password123', 10);
    user = new User({ username: 'alice', email: 'alice@example.com', password: hashed, name: 'Alice' });
    await user.save();
    console.log('Created user:', user._id.toString());
  } else {
    console.log('User already exists:', user._id.toString());
  }

  // Create sample salon
  let salon = await Salon.findOne({ name: 'Downtown Cuts' });
  if (!salon) {
    salon = new Salon({ name: 'Downtown Cuts', address: '123 Main St', services: ['Haircut','Shave'], rating: 4.5 });
    await salon.save();
    console.log('Created salon:', salon._id.toString());
  } else {
    console.log('Salon already exists:', salon._id.toString());
  }

  // Create a booking linking the user and salon
  let booking = await Booking.findOne({ user: user._id, salon: salon._id });
  if (!booking) {
    booking = new Booking({ user: user._id, salon: salon._id, service: 'Haircut', date: new Date(Date.now() + 24*60*60*1000) });
    await booking.save();
    console.log('Created booking:', booking._id.toString());
  } else {
    console.log('Booking already exists:', booking._id.toString());
  }

  await mongoose.disconnect();
  console.log('Done');
  process.exit(0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
