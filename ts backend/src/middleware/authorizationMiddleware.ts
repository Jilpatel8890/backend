import { Request, Response, NextFunction } from "express";

import { IRequestUser } from "../interfaces/iRequestUser";

import Permission from "../models/permissionModel";
import Module from "../models/moduleModel";
import User from "../models/userModels";

import { auditLogger } from "../utils/logger";

import { STATUS_CODES } from "../constants/statusCodes";
import { MESSAGES } from "../constants/messages";

export class AuthorizationMiddleware {
  public static authorize(
    moduleName: string,
    requiredPermission: "read" | "write"
  ) {
    return async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const user = (req as IRequestUser).user;

        if (!user?.userId) {
          auditLogger.warn({
            action: MESSAGES.AUDIT_ACTIONS.UNAUTHORIZED_REQUEST,
            method: req.method,
            url: req.originalUrl,
            ip: req.ip,
          });

          res.status(STATUS_CODES.UNAUTHORIZED).json({
            success: false,
            message: MESSAGES.COMMON.AUTHENTICATION_REQUIRED,
          });

          return;
        }

        let roleId: number | undefined = user.roleId;

        if (!roleId) {
          const userDb = await User.findByPk(user.userId);

          roleId = userDb?.roleId;
        }

        if (!roleId) {
          auditLogger.warn({
            action: MESSAGES.AUDIT_ACTIONS.ROLE_NOT_FOUND,
            userId: user.userId,
          });

          res.status(STATUS_CODES.FORBIDDEN).json({
            success: false,
            message: MESSAGES.AUTHORIZATION.ROLE_NOT_FOUND,
          });

          return;
        }

        const targetModule = await Module.findOne({
          where: {
            name: moduleName,
          },
        });

        if (!targetModule) {
          auditLogger.error({
            action: MESSAGES.AUDIT_ACTIONS.MODULE_NOT_FOUND,
            moduleName,
            userId: user.userId,
          });

          res.status(STATUS_CODES.FORBIDDEN).json({
            success: false,
            message: MESSAGES.AUTHORIZATION.MODULE_NOT_FOUND,
          });

          return;
        }

        const permission = await Permission.findOne({
          where: {
            roleId,
            moduleId: targetModule.id,
          },
        });
 
        if (!permission) {
          auditLogger.warn({
            action: MESSAGES.AUDIT_ACTIONS.PERMISSION_MAPPING_NOT_FOUND,
            userId: user.userId,
            roleId,
            module: moduleName,
          });

          res.status(STATUS_CODES.FORBIDDEN).json({
            success: false,
            message: MESSAGES.COMMON.ACCESS_DENIED,
          });

          return;
        }

        const isAllowed =
          requiredPermission === "read"
            ? permission.canRead
            : permission.canWrite;

        if (!isAllowed) {
          auditLogger.warn({
            action: MESSAGES.AUDIT_ACTIONS.ACCESS_DENIED,
            userId: user.userId,
            roleId,
            module: moduleName,
            requiredPermission,
          });

          res.status(STATUS_CODES.FORBIDDEN).json({
            success: false,
            message: MESSAGES.COMMON.ACCESS_DENIED,
          });

          return;
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  }
}