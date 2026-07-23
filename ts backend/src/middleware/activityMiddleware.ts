import { Request, Response, NextFunction } from "express";

import { resolveAuditUserId } from "../utils/resolveAuditUserId";
import { MESSAGES } from "../constants/messages";
import { AuditQueue } from "../queue/auditQueue";

const getAuditAction = (method: string, originalUrl: string): string => {
  const urlWithoutQuery = originalUrl.split("?")[0];
  const parts = urlWithoutQuery.split("/").filter(Boolean);
  const methodUpper = method.toUpperCase();

  if (parts.length === 0) return `${methodUpper} /`;

  const primarySegment = parts[0];

  if (primarySegment === "auth") {
    const subAction = parts[1];
    if (subAction === "signup") return MESSAGES.AUDIT_ACTIONS.CREATE_USER;
    if (subAction === "login") return MESSAGES.AUDIT_ACTIONS.LOGIN;
    if (subAction === "logout") return MESSAGES.AUDIT_ACTIONS.LOGOUT;
    if (subAction === "verify-otp") return MESSAGES.AUDIT_ACTIONS.VERIFY_OTP;
    if (subAction === "forgot-password") return MESSAGES.AUDIT_ACTIONS.FORGOT_PASSWORD;
    if (subAction === "reset-password") return MESSAGES.AUDIT_ACTIONS.RESET_PASSWORD;
  }

  if (primarySegment === "users") {
    if (parts.length === 1) {
      if (methodUpper === "POST") return MESSAGES.AUDIT_ACTIONS.CREATE_USER;
      if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_USERS;
    } else {
      const subAction = parts[1];
      if (subAction === "me") return MESSAGES.AUDIT_ACTIONS.GET_PROFILE;
      if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_USER;
      if (methodUpper === "PUT" || methodUpper === "PATCH") return MESSAGES.AUDIT_ACTIONS.UPDATE_USER;
      if (methodUpper === "DELETE") return MESSAGES.AUDIT_ACTIONS.DELETE_USER;
    }
  }

  if (primarySegment === "roles") {
    if (parts.length === 1) {
      if (methodUpper === "POST") return MESSAGES.AUDIT_ACTIONS.CREATE_ROLE;
      if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_ROLES;
    } else {
      if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_ROLE;
      if (methodUpper === "PUT" || methodUpper === "PATCH") return MESSAGES.AUDIT_ACTIONS.UPDATE_ROLE;
      if (methodUpper === "DELETE") return MESSAGES.AUDIT_ACTIONS.DELETE_ROLE;
    }
  }

  if (primarySegment === "modules") {
    if (parts.length === 1) {
      if (methodUpper === "POST") return MESSAGES.AUDIT_ACTIONS.CREATE_MODULE;
      if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_MODULES;
    } else {
      if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_MODULE;
      if (methodUpper === "PUT" || methodUpper === "PATCH") return MESSAGES.AUDIT_ACTIONS.UPDATE_MODULE;
      if (methodUpper === "DELETE") return MESSAGES.AUDIT_ACTIONS.DELETE_MODULE;
    }
  }

  if (primarySegment === "permissions") {
    if (parts.length === 1) {
      if (methodUpper === "POST") return MESSAGES.AUDIT_ACTIONS.CREATE_PERMISSION;
      if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_PERMISSIONS;
    } else {
      if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_PERMISSION;
      if (methodUpper === "PUT" || methodUpper === "PATCH") return MESSAGES.AUDIT_ACTIONS.UPDATE_PERMISSION;
      if (methodUpper === "DELETE") return MESSAGES.AUDIT_ACTIONS.DELETE_PERMISSION;
    }
  }

  if (primarySegment === "profile") {
    if (methodUpper === "GET") return MESSAGES.AUDIT_ACTIONS.GET_PROFILE;
    if (
      methodUpper === "PUT" ||
      methodUpper === "PATCH" ||
      methodUpper === "POST"
    ) {
      return MESSAGES.AUDIT_ACTIONS.UPDATE_PROFILE;
    }
  }

  if (primarySegment === "shorten") {
    if (methodUpper === "POST") {
      return MESSAGES.AUDIT_ACTIONS.CREATE_SHORT_URL;
    }
  }

  return `${methodUpper} ${originalUrl}`;
};

export class ActivityMiddleware {
  public static activityLogger(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {

    res.on("finish", async () => {

      try {

        if (
          req.originalUrl.startsWith("/audit-logs") ||
          req.originalUrl === "/shorten" ||
          req.method === "OPTIONS"
        ) {
          return;
        }

        const userId = await resolveAuditUserId(req);

        const action = getAuditAction(req.method, req.originalUrl);

        const success = AuditQueue.enqueue({
            action,
            userId,
            status: res.statusCode < 400 ? "SUCCESS" : "FAILURE",
            ip: req.ip || "",
            method: req.method,
            url: req.originalUrl,
            metadata: {
                statusCode: res.statusCode,
                query: req.query,
                params: req.params,
            },
            createdAt: new Date(),
        });

        if (!success) {
          console.warn("Audit Queue is full. Audit log skipped.");
        }

      } catch (error) {
        console.error("Activity Log Error:", error);
      }

    });

    next();
  }
}