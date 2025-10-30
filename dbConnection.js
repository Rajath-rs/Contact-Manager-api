const mongoose = require('mongoose');

const connectDb = async () => {
  try {
    console.log(" Mongo URI:", process.env.CONNECTION_STRING); // debug line
    const connect = await mongoose.connect(process.env.CONNECTION_STRING);
    console.log(
      "MongoDB connected:",
      connect.connection.host,
      connect.connection.name
    );
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
