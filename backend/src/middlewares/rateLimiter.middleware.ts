import rateLimit from "express-rate-limit";
import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { HttpStatus } from "../constants/index.js";

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req: Request, _res: Response, next: NextFunction) => {
    next(
      new AppError(
        "Too many requests from this IP, please try again later",
        HttpStatus.TOO_MANY_REQUESTS,
      ),
    );
  },
});
