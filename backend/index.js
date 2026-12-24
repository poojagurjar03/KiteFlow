import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import holdingsRoutes from "./routes/holdingsRoutes.js";
import positionsRoutes from "./routes/positionsRoutes.js";
import ordersRoutes from "./routes/ordersRoutes.js";

const MONGO_URL = process.env.MONGO_URL;
const PORT = process.env.PORT || 3002;

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      process.env.FRONTEND_URL,
      process.env.DASHBOARD_URL,
    ].filter(Boolean),
    credentials: true,
  }),
);
app.use(express.json());

app.use("/", authRoutes);
app.use("/", holdingsRoutes);
app.use("/", positionsRoutes);
app.use("/", ordersRoutes);

app.get("/", (req, res) => {
  res.send("Zerodha Clone Backend is running!");
});

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("DB connected!");
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB connection error:", err.message);
  });
