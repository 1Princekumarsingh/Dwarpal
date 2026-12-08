import type { Request, Response, NextFunction } from "express";

/**
 * 404 Not Found Handler
 * 
 * Handles requests to routes that don't exist.
 * Should be added BEFORE the error handler in app.ts
 */
export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.status(404).json({
    error: "not_found",
    error_description: `Route ${req.method} ${req.path} not found`,
  });
};
