const mongoose = require('mongoose');

let demoMode = true;
async function connectDB() {
  if (!process.env.MONGODB_URI) return false;
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
    demoMode = false;
    console.log('MongoDB connected');
    return true;
  } catch (error) {
    console.log('MongoDB unavailable - running temporary demo mode');
    return false;
  }
}
function isDemoMode() { return demoMode || mongoose.connection.readyState !== 1; }
module.exports = { connectDB, isDemoMode };
