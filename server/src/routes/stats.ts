import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ stats: { activeUsers: 142, pendingApprovals: 6, systemLoad: "Low" } });
});

export default router;
