require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const connectDB = require('../config/db');

(async () => {
  await connectDB();
  const email = 'muhammada.avaish@gmail.com';
  let existing = await User.findOne({ email });
  if (existing) return console.log('Admin already exists');
  const hashed = await bcrypt.hash('+971552903361', 10);
  const admin = new User({ name: 'Muhammad Ahmad', email, password: hashed, role: 'admin' });
  await admin.save();
  console.log('Admin created:', email, 'password: +971552903361');
  process.exit(0);
})();
