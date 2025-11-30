import express from "express";
import Razorpay from "razorpay";
import { RAZORPAY_KEY, RAZORPAY_SECRET } from "../config.js";

const router = express.Router();

router.post("/create-order", async (req, res) => {
  const R = new Razorpay({
    key_id: RAZORPAY_KEY,
    key_secret: RAZORPAY_SECRET
  });

  const order = await R.orders.create({
    amount: req.body.amount * 100,
    currency: "INR"
  });

  res.json(order);
});

export default router;