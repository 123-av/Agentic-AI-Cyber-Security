const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/agentic_ai";

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB Connected to", mongoUri);
  } catch (error) {
    console.error("DB Error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
