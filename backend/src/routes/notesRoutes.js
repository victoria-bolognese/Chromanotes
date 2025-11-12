import express from "express";
import {
  getAllNotes,
  createNote,
  deleteNote,
  updateNote,
  getNotesByTag,
  togglePinNote,
  getAllPinnedNotes,
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);
router.post("/", createNote);
router.delete("/:id", deleteNote);
router.put("/:id", updateNote);
router.get("/tag/:tagId", getNotesByTag);
router.patch("/:id/pin", togglePinNote);
router.get("/pinned", getAllPinnedNotes);

export default router;
