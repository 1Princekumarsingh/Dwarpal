import express from "express";
import helmet from "helmet";
import cors from "cors";
import routes from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";

export const createApp = () => {
  const app = express();

  // Security headers
  app.use(helmet());

  // CORS - allow frontend to call this API
  app.use(cors({
    origin: process.env.ALLOWED_ORIGINS?.split(",") || "http://localhost:3000",
    credentials: true,
  }));

  // Parse JSON bodies
  app.use(express.json());

  // Parse URL-encoded bodies (for form submissions)
  app.use(express.urlencoded({ extended: true }));

  // Mount routes
  app.use(routes);

  // 404 handler (for unmatched routes)
  app.use(notFoundHandler);

  // Error handling middleware (MUST be last!)
  app.use(errorHandler);

  return app;
};
