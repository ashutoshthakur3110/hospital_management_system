const mongoose = require('mongoose');

const connectDB = async () => {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is missing. Add your MongoDB Atlas URI to backend/.env.');
  }

  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');
};

module.exports = connectDB;