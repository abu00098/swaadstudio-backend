import express from "express";
import User from "../models/User.js";
const router = express.Router();

router.post("/signup", async (req, res) => {
  await User.create(req.body);
  res.json({ msg: "User Registered" });
});

router.post("/login", async (req, res) => {
  const u = await User.findOne(req.body);
  if (!u) return res.json({ error: "Invalid Details" });
  res.json(u);
});

export default router;