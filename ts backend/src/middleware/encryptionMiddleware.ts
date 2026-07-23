import { Request, Response, NextFunction } from "express";
import { EncryptionUtil } from "../utils/encryption";

const shouldEncryptResponses = (): boolean => {
  return process.env.ENCRYPT_RESPONSES !== "false";
};

const isAuthRoute = (req: Request): boolean => {
  return req.baseUrl === "/auth" || req.path.startsWith("/auth") ;
};

export const encryptionMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  if (!shouldEncryptResponses() || isAuthRoute(req)) {
    return next();
  }

  const originalJson = res.json.bind(res);

  res.json = function (body: any): Response {
    if (body?.data !== undefined && body?.data !== null) {
      body.data = EncryptionUtil.encryptJson(body.data);
    }

    return originalJson(body);
  };

  next();
};
