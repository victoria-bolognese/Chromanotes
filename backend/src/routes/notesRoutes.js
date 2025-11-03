import express from "express";
import {
  getAllNotes,
  createNote,
  deleteNote,
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);
router.post("/", createNote);

export default router;
