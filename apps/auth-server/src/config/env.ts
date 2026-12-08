import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.string().default("4000"),
  DATABASE_URL: z.string().min(1),
  SESSION_SECRET: z.string().min(32, "Session secret must be at least 32 characters"),
  ISSUER: z.string().url()
});

export const env = envSchema.parse(process.env);