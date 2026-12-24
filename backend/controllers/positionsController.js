import { PositionsModel } from "../model/PositionsModel.js";

export const getAllPositions = async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch Positions" });
  }
};
