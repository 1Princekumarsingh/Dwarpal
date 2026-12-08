import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors.js";
import { ZodError } from "zod";
import { env } from "../config/env.js";

/**
 * Centralized Error Handler
 * 
 * Catches all errors and formats them into proper JSON responses.
 * MUST be the last middleware in app.ts!
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Log error to console
  console.error("Error occurred:", {
    name: err.name,
    message: err.message,
    path: req.path,
    method: req.method,
    stack: err.stack,
  });

  // Handle Zod Validation Errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "invalid_request",
      error_description: "Validation failed",
      details: err.errors.map((e) => ({
        path: e.path.join("."),
        message: e.message,
      })),
    });
  }

  // Handle Application Errors (custom errors we throw)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.errorCode || "application_error",
      error_description: err.message,
    });
  }

  // Handle Prisma Errors (Database)
  if (err.name === "PrismaClientKnownRequestError") {
    return res.status(500).json({
      error: "server_error",
      error_description: "Database operation failed",
    });
  }

  // Unknown/Unexpected Errors
  const isProduction = env.NODE_ENV === "production";

  return res.status(500).json({
    error: "server_error",
    error_description: isProduction ? "An unexpected error occurred" : err.message,
    ...(isProduction ? {} : { stack: err.stack }),
  });
};
