import express from "express";
import Product from "../models/Product.js";
const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await Product.find());
});

router.get("/:id", async (req, res) => {
  res.json(await Product.findById(req.params.id));
});

router.post("/add", async (req, res) => {
  await Product.create(req.body);
  res.json({ msg: "Product Added" });
});

export default router;