import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import { MONGO_URL } from "./config.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URL).then(() => {
  console.log("MongoDB Connected");
});

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/pay", paymentRoutes);

app.get("/", (req, res) => {
  res.send("Swaad Studio Backend Running");
});

app.listen(5000, () => console.log("Server started on port 5000"));