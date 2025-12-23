const mongoose = require('mongoose');

module.exports.connect = async () => {
  try {
    const uri = process.env.DATABASE;
    if (!uri) {
      console.warn('DATABASE env not set, skipping MongoDB connection');
      return;
    }
    await mongoose.connect(uri, {
      // keep defaults; options can be set via env if needed
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};
