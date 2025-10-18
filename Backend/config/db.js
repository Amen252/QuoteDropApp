import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`Database connected at : ${conn.connection.name}`);
  } catch (err) {
    console.log(`Error while connecting to the database: ${err}`);
  }
};
