// backend/src/app.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import studentRoutes from "./routes/students.js";
import "./db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
