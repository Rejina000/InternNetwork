const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('../config/db');
const User = require('../models/User');

async function seedAdmin() {
  await connectDB();

  const email = (process.env.ADMIN_EMAIL || 'admin@internnetwork.local').toLowerCase();
  const plainPassword = process.env.ADMIN_PASSWORD || 'AdminPass123!';

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Admin already exists: ${email}`);
    await mongoose.connection.close();
    return;
  }

  const passwordHash = await bcrypt.hash(plainPassword, 10);
  await User.create({
    name: 'System Admin',
    email,
    passwordHash,
    role: 'admin',
  });

  console.log(`Created admin user: ${email}`);
  await mongoose.connection.close();
}

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
