import Tag from "../models/Tag.js";
import mongoose from "mongoose";

export async function getAllTags(_, res) {
  try {
    const tags = await Tag.find();
    res.status(200).json(tags);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
}
