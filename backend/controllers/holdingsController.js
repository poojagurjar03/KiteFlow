import { HoldingsModel } from "../model/HoldingsModel.js";

export const getAllHoldings = async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch Holdings" });
  }
};
