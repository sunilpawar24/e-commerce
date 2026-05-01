const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/user.model');

dotenv.config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to DB');

    const username = 'shopease_admin';
    const email = 'shopease_admin@gmail.com';
    const password = 'admin123';

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      existingUser.password = await User.hashPassword(password);
      existingUser.role = 'admin';
      await existingUser.save();
      console.log('Admin user updated successfully.');
    } else {
      const hashedPassword = await User.hashPassword(password);
      const newAdmin = new User({
        username,
        email,
        password: hashedPassword,
        role: 'admin'
      });
      await newAdmin.save();
      console.log('New Admin user created successfully.');
    }

    console.log(`Credentials:
Email: ${email}
Password: ${password}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();
