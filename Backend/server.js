import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter  from './routes/authRouter.js'
import { connectDB } from "./config/db.js";
dotenv.config();
const app = express();
app.use(cors());
app.use('/api/auth/' , authRouter)
app.use(express.urlencoded({ extended: true }));

app.use(express.json());
connectDB();

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Sevrer is running on Port: ${PORT}`);
});
