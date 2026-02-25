import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Already connected check
    if (mongoose.connections[0].readyState) {
      console.log("MongoDB already connected");
      return;
    }

    if (!process.env.MONGODB_URL) {
      throw new Error("MONGODB_URL is not defined in environment variables");
    }

    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGODB_URL);

    console.log("MongoDB Connected Successfully ✅");
  } catch (error) {
    console.error("MongoDB Connection Error ❌:", error);
    process.exit(1); // stop server if DB not connected
  }
};

export default connectDB;
