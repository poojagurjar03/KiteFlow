import { OrdersModel } from "../model/OrdersModel.js";
import { HoldingsModel } from "../model/HoldingsModel.js";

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
    const orderQty = Number(qty);
    const orderPrice = Number(price);

    const newOrder = new OrdersModel({
      name,
      qty: orderQty,
      price: orderPrice,
      mode,
    });

    await newOrder.save();

    const existingHolding = await HoldingsModel.findOne({ name });

    if (mode === "BUY") {
      if (existingHolding) {
        const totalOldCost = existingHolding.qty * existingHolding.avg;
        const totalNewCost = orderQty * orderPrice;
        const updatedQty = existingHolding.qty + orderQty;

        existingHolding.avg = (totalOldCost + totalNewCost) / updatedQty;
        existingHolding.qty = updatedQty;
        existingHolding.price = orderPrice;
        await existingHolding.save();
      } else {
        const newHolding = new HoldingsModel({
          name,
          qty: orderQty,
          avg: orderPrice,
          price: orderPrice,
          net: "+0.00%",
          day: "+0.00%",
        });
        await newHolding.save();
      }
    } else if (mode === "SELL") {
      if (existingHolding) {
        const updatedQty = existingHolding.qty - orderQty;
        if (updatedQty <= 0) {
          await HoldingsModel.deleteOne({ _id: existingHolding._id });
        } else {
          existingHolding.qty = updatedQty;
          existingHolding.price = orderPrice;
          await existingHolding.save();
        }
      }
    }

    res
      .status(201)
      .json({ message: "Order placed and holdings updated!", order: newOrder });
  } catch (err) {
    res.status(400).json({ error: "Failed to place order" });
  }
};
