import Setting from "../models/Setting.js";
import mongoose from "mongoose";

export const getSettings = async (req, res) => {
  try {
    const settings = await Setting.findOne();
    res.status(200).json(settings);
  } catch (error) {
    console.error("Error in getSettings controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
