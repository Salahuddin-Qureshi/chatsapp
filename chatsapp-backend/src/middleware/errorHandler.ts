import { NextFunction, Request, Response } from "express";
import { HttpError, isHttpError } from "../utils/httpError";

export const notFoundHandler = (_req: Request, _res: Response, next: NextFunction) => {
  next(new HttpError(404, "Resource not found"));
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (isHttpError(err)) {
    return res.status(err.status).json({
      error: err.message,
      details: err.details ?? null,
    });
  }

  console.error(err);
  return res.status(500).json({
    error: "Internal server error",
  });
};

