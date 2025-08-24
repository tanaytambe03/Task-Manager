// const mongoose = require("mongoose");

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URL, {});
//         console.log("MongoDB connected");
//     } catch (err) {
//         console.error("Error connecting to MongoDB", err);
//     }
// };
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected"); // This should show in console
  } catch (err) {
    console.error("Error connecting to MongoDB", err);
    process.exit(1); // Stop server if DB fails
  }
};

// Export the function so server.js can use it
module.exports = connectDB;
