// 1. Force Google & Cloudflare DNS immediately to bypass ISP/Network blocks
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

// 2. Core Dependencies
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// 3. Application Routes
import authRoutes from "./routes/auth.js";
import orderRoutes from "./routes/orders.js";

// 4. Initialization
dotenv.config();
const app = express();

// 5. Middleware Setup
app.use(cors());
app.use(express.json());

// 6. API Route Registrations
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// 7. MongoDB Connection Logic
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully! ✅"))
  .catch((err) => {
    console.error("MongoDB connection error ❌");
    console.error("Reason:", err.message);
  });

// 8. Base Health Check Route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// 9. Fallback 404 Route Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// 10. Start Server
const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});