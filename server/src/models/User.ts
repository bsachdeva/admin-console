import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: String,
  isActive: Boolean,
});

export const UserModel = mongoose.models.User || mongoose.model("User", userSchema);
