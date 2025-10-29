const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },   // Unique username
  email: { type: String, required: true, unique: true },      // Unique email
  password: { type: String, required: true },                 // Hashed password
  name: { type: String },                                     // Full Name
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
