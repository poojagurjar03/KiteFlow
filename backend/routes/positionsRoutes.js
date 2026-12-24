import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { getAllPositions } from "../controllers/positionsController.js";

const router = express.Router();

router.get("/allPositions", verifyToken, getAllPositions);

export default router;
