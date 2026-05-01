const mongoose = require('mongoose');
require('dotenv').config();
const userModel = require('./models/user.model');

async function makeAllAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to DB');
    
    const result = await userModel.updateMany({}, { role: 'admin' });
    console.log(`Updated ${result.modifiedCount} users to admin role.`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

makeAllAdmin();
