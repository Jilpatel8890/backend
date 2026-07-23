import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { Jwt } from "../utils/jwt";
import { IRequestUser } from "../interfaces/iRequestUser";
import { authLogger } from "../utils/logger";
import { STATUS_CODES } from "../constants/statusCodes";
import { MESSAGES } from "../constants/messages";

export class AuthMiddleware {
  public static authenticate(req: Request, res: Response, next: NextFunction): void {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader) {
        authLogger.warn({
          event: "AUTH_FAILED",
          reason: "AUTH_HEADER_MISSING",
          ip: req.ip,
          method: req.method,
          url: req.originalUrl,
        });

        res.status(STATUS_CODES.UNAUTHORIZED).json({
          success: false,
          message: MESSAGES.COMMON.AUTHENTICATION_REQUIRED,
        });

        return;
      }

      const [scheme, token] = authHeader.split(" ");

      if (scheme !== "Bearer" || !token) {
        authLogger.warn({
          event: "AUTH_FAILED",
          reason: "INVALID_TOKEN_FORMAT",
          ip: req.ip,
          method: req.method,
          url: req.originalUrl,
        });

        res.status(STATUS_CODES.UNAUTHORIZED).json({
          success: false,
          message: MESSAGES.AUTH.INVALID_TOKEN_FORMAT,
        });

        return;
      }

      const decodedPayload = jwt.decode(token) as any;

      console.log("=== TOKEN DEBUG ===");
      console.log("Token payload:", decodedPayload);
      console.log("Current Server Time:", new Date().toISOString());

      if (decodedPayload && decodedPayload.exp) {
        console.log("Token Exp Time:     ", new Date(decodedPayload.exp * 1000).toISOString());
        console.log("Is Token Expired?   ", decodedPayload.exp < Math.floor(Date.now() / 1000));
      } else {
        console.log("Could not parse expiration claim from token.");
      }


      const decoded = Jwt.verifyAccessToken(token);
      const rawIp = req.ip || req.socket.remoteAddress || "";
      const ip = rawIp === "::1" ? "127.0.0.1" : rawIp.replace("::ffff:", "");

      (req as IRequestUser).user = {
        ...(decoded as any),
        ip,
      };

      authLogger.info({
        event: "AUTH_SUCCESS",
        userId: (decoded as any).userId,
        roleId: (decoded as any).roleId,
        method: req.method,
        url: req.originalUrl,
      });

      next();
    } catch (error: any) {
      authLogger.error({
        event: "AUTH_ERROR",
        message: error.message,
        method: req.method,
        url: req.originalUrl,
        ip: req.ip,
      });

      res.status(STATUS_CODES.UNAUTHORIZED).json({
        success: false,
        message:
          error.message === "jwt expired"
            ? MESSAGES.AUTH.TOKEN_EXPIRED
            : MESSAGES.AUTH.INVALID_TOKEN,
      });
      return;
    }
  }
}
