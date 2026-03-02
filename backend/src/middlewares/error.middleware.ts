import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import logger from "../config/logger.js";
import { HttpStatus } from "../constants/index.js";

export const errorMiddleware = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  let error: AppError;

  if (err instanceof AppError) {
    error = err;
  } else {
    // Unknown / programming error → wrap in AppError
    error = new AppError(
      err.message || "Something went wrong",
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
    error.isOperational = false;
  }

  res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
  });

  if (!error.isOperational) {
    logger.error({ error }, "Unexpected Error");
  }
};
