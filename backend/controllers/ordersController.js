import { OrdersModel } from "../model/OrdersModel.js";

export const getAllOrders = async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({});
    res.json(allOrders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch Orders" });
  }
};

export const createNewOrder = async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    const newOrder = new OrdersModel({ name, qty, price, mode });

    await newOrder.save();
    res.status(201).json({ message: "Order saved!", order: newOrder });
  } catch (err) {
    res.status(400).json({ error: "Failed to save order" });
  }
};
