import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import {
  getAllOrders,
  createNewOrder,
} from "../controllers/ordersController.js";

const router = express.Router();

router.get("/allOrders", verifyToken, getAllOrders);
router.post("/newOrder", verifyToken, createNewOrder);

export default router;
