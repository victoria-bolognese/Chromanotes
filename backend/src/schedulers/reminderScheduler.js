import cron from "node-cron";
import Note from "../models/Note.js";
import { sendNotification } from "../services/notificationService.js";

cron.schedule("* * * * *", async () => {
  const now = new Date();

  const notesToRemind = await Note.find({
    reminderTime: { $lte: now },
    reminderSent: false,
  });

  for (const note of notesToRemind) {
    await sendNotification(note);

    note.reminderSent = true;
    await note.save();
  }
});
