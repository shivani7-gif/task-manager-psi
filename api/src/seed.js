import 'dotenv/config';
import mongoose from 'mongoose';
import User from './src/models/user.model.js';

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const exists = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!exists) {
    await User.create({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, role: 'admin' });
    console.log('Admin created');
  } else {
    console.log('Admin already exists');
  }
  await mongoose.disconnect();
  process.exit(0);
})();
