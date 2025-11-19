import express from "express";
import {
  getAllNotes,
  createNote,
  deleteNote,
  updateNote,
  getNotesByTag,
  addTagToNote,
  removeTagFromNote,
  togglePinNote,
  getAllPinnedNotes,
  exportNote,
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);
router.post("/", createNote);
router.delete("/:id", deleteNote);
router.put("/:id", updateNote);
router.get("/tag/:tagId", getNotesByTag);
router.post("/:id/tags", addTagToNote);
router.delete("/:id/tags/:tagId", removeTagFromNote);
router.patch("/:id/pin", togglePinNote);
router.get("/pinned", getAllPinnedNotes);
router.get("/:id/export", exportNote);

export default router;
