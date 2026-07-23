import { Request, Response, NextFunction } from "express";
import logger from "../utils/logger";
import { IRequestUser } from "../interfaces/iRequestUser";

export class LoggerMiddleware {
  public static requestLogger(req: Request, res: Response, next: NextFunction): void {
    logger.info({
      type: "REQUEST",
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      userId: (req as IRequestUser).user?.userId,
    });

    next();
  }
}
