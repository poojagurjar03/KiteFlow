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

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://kiteflow.onrender.com",
  "https://kiteflow-dashboard.onrender.com",
  process.env.FRONTEND_URL,
  process.env.DASHBOARD_URL,
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    console.log("Blocked by CORS:", origin);
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options(/(.*)/, cors(corsOptions));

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
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB connection error:", err.message);
  });
