import dotenv from "dotenv";
import { z } from "zod";
import logger from "./logger.js";
dotenv.config();

/**
 * Environment schema
 * All required variables must be declared here
 */
const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  PORT: z
    .string()
    .default("9000")
    .transform((val) => Number(val)),

  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),

  JWT_SECRET: z
    .string()
    .min(32, "JWT_SECRET is required and must be at least 32 characters long"),

  JWT_EXPIRES_IN: z.string().default("1d"),

  CORS_ORIGIN: z.string().min(1, "CORS_ORIGIN is required"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  logger.error(
    { errors: parsed.error.format() },
    "Invalid environment variables",
  );
  process.exit(1);
}

const env = parsed.data;

/**
 * Typed config object
 */
export const config = {
  NODE_ENV: env.NODE_ENV,
  PORT: env.PORT,
  DATABASE_URL: env.DATABASE_URL,
  JWT_SECRET: env.JWT_SECRET,
  JWT_EXPIRES_IN: env.JWT_EXPIRES_IN,
  CORS_ORIGIN: env.CORS_ORIGIN,
} as const;
