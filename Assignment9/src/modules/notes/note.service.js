import { noteModel } from "./../../database/models/note.model.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

let token;

export const addNote = async (authHeader, data) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  let { title, content } = data;
  let noteAdded = await noteModel.insertOne({
    title,
    content,
    userId,
  });
  if (noteAdded) {
    return { status: 200, message: "Note Created", noteAdded };
  } else {
    return { status: 400, message: "Bad Request" };
  }
};

export const updateNote = async (authHeader, data, noteId) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  let dataUpdates = {};
  const existNote = await noteModel.findOne({ _id: noteId });
  if (!existNote) {
    return { status: 404, message: "Note not found" };
  }
  if (existNote.userId != userId) {
    return { status: 401, message: "You are not the owner" };
  }
  if (data.title) {
    dataUpdates.title = data.title;
  }
  if (data.content) {
    dataUpdates.content = data.content;
  }
  const updatedNote = await noteModel.findByIdAndUpdate(noteId, dataUpdates, {
    new: true,
  });
  return {
    status: 200,
    message: "Note updated successfully",
    noteUpdated: updatedNote,
  };
};

export const replaceNote = async (authHeader, data, noteId) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  const existNote = await noteModel.findOne({ _id: noteId });
  if (!existNote) {
    return { status: 404, message: "Note not found" };
  }
  if (existNote.userId != userId) {
    return { status: 401, message: "You are not the owner" };
  }
  let { title, content } = data;
  if (!title && !content) {
    return { status: 400, message: "Bad Request" };
  }
  const replacedNote = await noteModel.replaceOne(
    { _id: noteId },
    { title, content, userId },
    {
      new: true,
    },
  );
  return {
    status: 200,
    message: "Note replaced successfully",
    noteReplaced: replacedNote,
  };
};

export const updateAllNotesTitle = async (authHeader, data, noteId) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  const existNote = await noteModel.findOne({ _id: noteId });
  if (!existNote) {
    return { status: 404, message: "Note not found" };
  }
  if (existNote.userId != userId) {
    return { status: 401, message: "You are not the owner" };
  }
  const { title } = data;
  if (!title) {
    return { status: 400, message: "New title is required" };
  }
  const updatedNotes = await noteModel.updateMany(
    { userId },
    { $set: { title } },
  );
  return {
    status: 200,
    message: "Notes updated successfully",
    notesUpdated: updatedNotes,
  };
};

export const deleteNote = async (authHeader, noteId) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  const existNote = await noteModel.findOne({ _id: noteId });
  if (!existNote) {
    return { status: 404, message: "Note not found" };
  }
  if (existNote.userId != userId) {
    return { status: 401, message: "You are not the owner" };
  }
  const deletedNote = await noteModel.findByIdAndDelete({ _id: noteId });
  return {
    status: 200,
    message: "Note deleted successfully",
    deletedNote,
  };
};

export const getUserNotes = async (authHeader, notesDetails) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;

  const skip = (parseInt(notesDetails.page) - 1) * parseInt(notesDetails.limit);

  const notes = await noteModel
    .find({ userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(notesDetails.limit));

  return { status: 200, notes };
};

export const getNoteById = async (authHeader, noteId) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;

  const existNote = await noteModel.findById(noteId);
  if (!existNote) {
    return { status: 404, message: "Note not found" };
  }
  if (existNote.userId != userId) {
    return { status: 401, message: "You are not the owner" };
  }

  return {
    status: 200,
    message: "Note Data",
    existNote,
  };
};

export const getNoteByContent = async (authHeader, content) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;

  const existNote = await noteModel.findOne({ userId, content });
  if (!existNote) {
    return { status: 404, message: "Note not found" };
  }
  return { status: 200, message: "Note Data", existNote };
};

export const getNotesWithUserInfo = async (authHeader) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;

  const notesData = await noteModel
    .find({ userId })
    .select("title userId createdAt")
    .populate("userId", "email");

  return { status: 200, message: "Notes Data", notesData };
};

export const aggregateNotes = async (authHeader, title) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  console.log(title);

  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;

  const noteData = await noteModel.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        title: title,
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $project: {
        title: 1,
        userId: 1,
        createdAt: 1,
        "user.name": 1,
        "user.email": 1,
      },
    },
  ]);
  return { status: 200, message: "Note Data", noteData };
};

export const deleteAllNotes = async (authHeader) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  const deletedNotes = await noteModel.deleteMany({ userId });
  return {
    status: 200,
    message: "Deleted all notes",
    notesDeleted: deletedNotes,
  };
};
