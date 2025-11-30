import express from "express";
import Order from "../models/Order.js";
const router = express.Router();

router.post("/create", async (req, res) => {
  const order = await Order.create(req.body);
  res.json(order);
});

router.get("/:userId", async (req, res) => {
  res.json(await Order.find({ userId: req.params.userId }));
});

export default router;