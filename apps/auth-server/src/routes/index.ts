import { Router } from "express";

const router = Router();

// Root endpoint
router.get("/", (req, res) => {
  res.json({
    service: "Dwarpal OAuth 2.0 Authorization Server",
    version: "1.0.0",
    endpoints: {
      health: "/health",
    },
  });
});

// Health check endpoint
router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "dwarpal",
    timestamp: new Date().toISOString(),
  });
});

export default router;