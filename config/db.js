const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch (error) {
    console.log("Error connecting to DB");
    process.exit(1);
  }
};

module.exports = connectDb;
