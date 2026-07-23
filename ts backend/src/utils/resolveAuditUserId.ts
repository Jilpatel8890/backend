import { Request } from "express";

import User from "../models/userModels";
import { IRequestUser } from "../interfaces/iRequestUser";
import { IAuthPayload } from "../interfaces/iAuthPayload";
import { Jwt } from "./jwt";

const getBearerToken = (req: Request): string | undefined => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return undefined;
  }

  return authHeader.split(" ")[1];
};

const getUserIdFromAccessToken = (token: string): number | undefined => {
  try {
    const decoded = Jwt.verifyAccessToken(token) as IAuthPayload;
    return decoded?.userId;
  } catch {
    return undefined;
  }
};

const getUserIdFromRefreshToken = (token: string): number | undefined => {
  try {
    const decoded = Jwt.verifyRefreshToken(token) as {
      userId?: number;
    };

    return decoded?.userId;
  } catch {
    return undefined;
  }
};

export const resolveAuditUserId = async (req: Request): Promise<number | undefined> => {
  const authenticatedUser = (req as IRequestUser).user;

  if (authenticatedUser?.userId) {
    return authenticatedUser.userId;
  }

  const accessToken = getBearerToken(req);

  if (accessToken) {
    const userId = getUserIdFromAccessToken(accessToken);

    if (userId) {
      return userId;
    }
  }

  const refreshToken =
    req.body?.refreshToken ??
    (req as Request & { cookies?: { refreshToken?: string } }).cookies?.refreshToken;

  if (typeof refreshToken === "string" && refreshToken.length > 0) {
    const userId = getUserIdFromRefreshToken(refreshToken);

    if (userId) {
      return userId;
    }
  }

  const email = req.body?.email;

  if (typeof email === "string" && email.length > 0) {
    const user = await User.findOne({
      where: { email },
    });

    return user?.id;
  }

  return undefined;
};

export const resolveClientIp = (req: Request): string => {
  const forwarded = req.headers["x-forwarded-for"];

  if (typeof forwarded === "string") {
    return forwarded.split(",")[0].trim();
  }

  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0];
  }

  if (req.socket?.remoteAddress) {
    return req.socket.remoteAddress;
  }

  return req.ip || "";
};
