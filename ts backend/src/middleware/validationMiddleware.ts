import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
import { STATUS_CODES } from "../constants/statusCodes";

export const validate =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(STATUS_CODES.BAD_REQUEST).json({
        success: false,
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    req.body = result.data;
    next();
  };
