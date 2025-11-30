import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  total: Number,
  status: {
    type: String,
    default: "Processing"
  },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Order", OrderSchema);