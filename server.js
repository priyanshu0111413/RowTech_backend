import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import userRoutes from "./routes/users.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();  // ✅ Must be called as a function

// Middlewares
app.use(cors());
app.use(express.json());

// ✅ Serve React build folder
app.use(express.static(path.join(__dirname, "dist")));

// ✅ API Routes
app.use("/api/users", userRoutes);

// ✅ Fix for Express 5 — wildcard syntax changed
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});