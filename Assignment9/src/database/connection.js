import mongoose from "mongoose";

export const DBConnection = async () => {
  await mongoose
    .connect("mongodb://127.0.0.1:27017/stickyNotes")
    .then(() => {
      console.log("Database Connected");
    })
    .catch((err) => {
      console.error("Unable to connect : ", err);
    });
};
