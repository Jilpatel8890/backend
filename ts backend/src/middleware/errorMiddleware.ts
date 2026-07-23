import { Request, Response, NextFunction } from "express";

import logger from "../utils/logger";
import { STATUS_CODES } from "../constants/statusCodes";
import { MESSAGES } from "../constants/messages";

export class ErrorMiddleware {
  public static handle(error: any, req: Request, res: Response, next: NextFunction): void {
    if (error.code === "LIMIT_FILE_SIZE") {
      res.status(STATUS_CODES.BAD_REQUEST).json({
        success: false,
        message: MESSAGES.UPLOAD.LIMIT_FILE_SIZE,
      });
      return;
    }

    if (error.name === "SequelizeUniqueConstraintError" || error.name === "SequelizeValidationError") {
      const message = error.errors?.[0]?.message || error.message || "Validation Error";
      res.status(STATUS_CODES.BAD_REQUEST).json({
        success: false,
        message,
      });
      return;
    }

    let statusCode = error.statusCode || error.status;

    if (!statusCode) {
      const msg = (error.message || "").toLowerCase();
      if (msg.includes("not found")) {
        statusCode = STATUS_CODES.NOT_FOUND;
      } else if (msg.includes("already exists")) {
        statusCode = STATUS_CODES.CONFLICT;
      } else {
        statusCode = STATUS_CODES.INTERNAL_SERVER_ERROR;
      }
    }

    logger.error({
      type: "ERROR",
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      statusCode,
      message: error.message,
      stack: error.stack,
    });

    res.status(statusCode).json({
      success: false,
      message: error.message || "Server Error",
    });
  }
}
