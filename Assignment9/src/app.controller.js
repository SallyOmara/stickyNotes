import express, { json } from "express";
import { DBConnection } from "./database/connection.js";
import userRouter from "./modules/users/user.controller.js";
import noteRouter from "./modules/notes/note.controller.js";

export const bootstrap = async () => {
  const app = express();
  const port = 3000;
  app.use(json());
  app.use("/users", userRouter);
  app.use("/notes", noteRouter);
  await DBConnection();

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};
