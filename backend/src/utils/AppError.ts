import { HttpStatus, ResponseStatus } from "../constants/index.js";

export class AppError extends Error {
  public statusCode: number;
  public status: ResponseStatus;
  public isOperational: boolean;

  constructor(message: string, statusCode: HttpStatus) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? ResponseStatus.FAIL : ResponseStatus.ERROR;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}
