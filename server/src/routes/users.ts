import { Router } from "express";
import { UserModel } from "../models/User";

const router = Router();
const seed = [
  { name: "Alice Johnson", email: "alice@example.com", role: "admin", isActive: true },
  { name: "Ben Turner", email: "ben@example.com", role: "editor", isActive: true },
  { name: "Carmen Lee", email: "carmen@example.com", role: "viewer", isActive: false },
];

router.get("/", async (_req, res) => {
  const existing = await UserModel.find().lean();
  if (existing.length === 0) {
    await UserModel.insertMany(seed);
    return res.json({ users: seed });
  }
  res.json({ users: existing });
});

export default router;
