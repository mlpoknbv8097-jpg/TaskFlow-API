import mongoose from "mongoose";

const DBSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: false },
  Completed: { type: Boolean, default: false },
});

export default mongoose.model("Task", DBSchema);
