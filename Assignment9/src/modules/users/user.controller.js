import Router from "express";
import {
  deleteUser,
  getUserData,
  login,
  signup,
  updateUser,
} from "./user.service.js";

const router = Router();

router.post("/signup", async (req, res) => {
  let userData = await signup(req.body);
  return res.json(userData);
});

router.post("/login", async (req, res) => {
  let userData = await login(req.body);
  return res.json(userData);
});

router.patch("/update-user", async (req, res) => {
  const updatedUser = await updateUser(req.headers.authorization, req.body);
  res.json(updatedUser);
});

router.delete("/delete-user", async (req, res) => {
  const deletedUser = await deleteUser(req.headers.authorization, req.body);
  res.json(deletedUser);
});

router.get("/get-user-data", async (req, res) => {
  const userData = await getUserData(req.headers.authorization);
  res.json(userData);
});

export default router;
