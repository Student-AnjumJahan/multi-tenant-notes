import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["Admin", "Member"], required: true },
  tenant: { type: String, required: true }, // Acme or Globex
});

export default mongoose.model("User", userSchema);
