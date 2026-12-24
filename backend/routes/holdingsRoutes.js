import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { getAllHoldings } from "../controllers/holdingsController.js";

const router = express.Router();

router.get("/allHoldings", verifyToken, getAllHoldings);

export default router;
