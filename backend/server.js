import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js"; 
// import nutritionRoutes from "./routes/nutritionRoutes.js"


dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Use your routes
app.use("/api/auth", authRoutes);

// app.use("/api/nutrition", nutritionRoutes);




// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.listen(process.env.PORT || 5000, () =>
  console.log(`✅ Backend running on http://localhost:${process.env.PORT || 5000}`)
);
