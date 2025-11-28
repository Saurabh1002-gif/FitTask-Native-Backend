const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // hashed
  googleId: { type: String }, // if signed-up via Google
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
