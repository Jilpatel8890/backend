import { Router } from "express";

import { AuditLogController } from "../controller/auditLogController";
import { AuthMiddleware } from "../middleware/authMiddleware";
import { AuthorizationMiddleware } from "../middleware/authorizationMiddleware";

const router = Router();

const auditLogController = new AuditLogController();

router.get(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Audit Logs","read"),
  auditLogController.getAuditLogs
);

export default router;
