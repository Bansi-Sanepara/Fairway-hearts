import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import supabase from "./supabaseClient.js";
import authRoutes from "./routes/auth.js";
import scoreRoutes from "./routes/score.js";
import drawRoutes from "./routes/draw.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/score", scoreRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/draw", drawRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Backend running");
});

// Test DB
app.get("/test-db", async (req, res) => {
  const { data, error } = await supabase.from("users").select("*");

  if (error) return res.status(500).json(error);
  res.json(data);
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});