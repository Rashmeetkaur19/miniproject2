// server.js
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON body

// Routes
app.use("/api/employees", employeeRoutes);

// Health-check
app.get("/", (req, res) => res.send("miniproject2 - MEN CRUD API is running"));

// Use PORT from .env or fallback to 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
