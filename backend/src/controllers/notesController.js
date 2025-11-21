import Note from "../models/Note.js";
import mongoose from "mongoose";

export async function getAllNotes(_, res) {
  try {
    const notes = await Note.find();
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes controller", error);
    res.status(500).send("Internal Server Error");
  }
}

export async function getAllPinnedNotes(_, res) {
  try {
    const notes = await Note.find({ pinned: true });
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes controller", error);
    res.status(500).send("Internal Server Error");
  }
}

export async function createNote(req, res) {
    try {
    const { title, content, color, fontStyle, fontSize} = req.body;
    const note = new Note({title, content, color, fontStyle, fontSize,});
    const saved = await note.save();
    console.log("Saved note:", saved);
        const savedNote = await note.save();
        res.status(201).json(savedNote);
      } catch (error) {
        console.error("Error in createNote controller", error);
        res.status(500).json({ message: "Internal server error" });
      }
  }

export async function deleteNote(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const deletedNote = await Note.findByIdAndDelete(id);
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res
      .status(200)
      .json({ message: "Note deleted successfully", note: deletedNote });
  } catch (error) {
    console.error("Error in deleteNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content, color, fontStyle, fontSize } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content, color, fontStyle, fontSize },
      {
        new: true,
      }
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json(updatedNote);
  } catch (error) {
    console.error("Error in updateNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getNotesByTag(req, res) {
  try {
    const { tagId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(tagId)) {
      return res.status(400).json({ message: "Invalid tag ID" });
    }

    const notes = await Note.find({ tags: tagId }).populate("tags");

    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getNotesByTag controller", error);
    res.status(500).send("Internal Server Error");
  }
}

export async function addTagToNote(req, res) {
  try {
    const {id} = req.params;
    const { tagId } = req.body;
        console.log("noteId:", id, "tagId:", tagId); // 🔍 check values

    if (
      !mongoose.Types.ObjectId.isValid(id) ||
      !mongoose.Types.ObjectId.isValid(tagId)
    ) {
      return res.status(400).json({ message: "Invalid note ID or tag ID" });
    }

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (!note.tags.includes(tagId)) {
      note.tags.push(tagId);
      await note.save();
    }

    res.status(200).json(note);
  } catch (error) {
    console.error("Error in addTagToNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function removeTagFromNote(req, res) {
  try {
    const { id, tagId } = req.params;

    if (
      !mongoose.Types.ObjectId.isValid(id) ||
      !mongoose.Types.ObjectId.isValid(tagId)
    ) {
      return res.status(400).json({ message: "Invalid note ID or tag ID" });
    }

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    note.tags = note.tags.filter((tag) => tag.toString() !== tagId.toString());
    await note.save();

    res.status(200).json(note);
  } catch (error) {
    console.error("Error in removeTagFromNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function togglePinNote(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    note.pinned = !note.pinned;

    const updatedNote = await note.save();

    res.status(200).json(updatedNote);
  } catch (error) {
    console.error("Error in togglePinNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
