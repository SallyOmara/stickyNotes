import Router from "express";
import {
  addNote,
  aggregateNotes,
  deleteAllNotes,
  deleteNote,
  getNoteByContent,
  getNoteById,
  getNotesWithUserInfo,
  getUserNotes,
  replaceNote,
  updateAllNotesTitle,
  updateNote,
} from "./note.service.js";

const router = Router();

router.post("/add-note", async (req, res) => {
  let userData = await addNote(req.headers.authorization, req.body);
  return res.json(userData);
});

router.patch("/update-note/:id", async (req, res) => {
  const updatedNote = await updateNote(
    req.headers.authorization,
    req.body,
    req.params.id,
  );
  res.json(updatedNote);
});

router.put("/replace-note/:id", async (req, res) => {
  const replacedNote = await replaceNote(
    req.headers.authorization,
    req.body,
    req.params.id,
  );
  res.json(replacedNote);
});
router.patch("/update-all-notes-title/:id", async (req, res) => {
  const updatedNotes = await updateAllNotesTitle(
    req.headers.authorization,
    req.body,
    req.params.id,
  );
  res.json(updatedNotes);
});

router.delete("/delete-note/:id", async (req, res) => {
  const deletedNote = await deleteNote(
    req.headers.authorization,
    req.params.id,
  );
  res.json(deletedNote);
});

router.get("/get-user-notes", async (req, res) => {
  const notesData = await getUserNotes(req.headers.authorization, req.query);
  res.json(notesData);
});

router.get("/get-note-by-id/:id", async (req, res) => {
  const noteData = await getNoteById(req.headers.authorization, req.params.id);
  res.json(noteData);
});

router.get("/get-note-by-content", async (req, res) => {
  const noteData = await getNoteByContent(
    req.headers.authorization,
    req.query.content,
  );
  res.json(noteData);
});

router.get("/get-all-notes-userInfo", async (req, res) => {
  const notesData = await getNotesWithUserInfo(req.headers.authorization);
  res.json(notesData);
});

router.get("/aggregate", async (req, res) => {
  const result = await aggregateNotes(
    req.headers.authorization,
    req.query.title,
  );
  res.status(result.status).json(result);
});

router.delete("/delete-all-notes", async (req, res) => {
  const deletedNotes = await deleteAllNotes(req.headers.authorization);
  res.json(deletedNotes);
});

export default router;
