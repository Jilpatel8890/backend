import express from "express";
import { PermissionController } from "../controller/permissionControllers";
import { AuthMiddleware } from "../middleware/authMiddleware";
import { AuthorizationMiddleware } from "../middleware/authorizationMiddleware";

const router = express.Router();
const permissionController = new PermissionController();

router.post(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "write"),
  permissionController.createPermission
);

router.get(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "read"),
  permissionController.getPermissions
);

router.get(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "read"),
  permissionController.getPermissionById
);

router.put(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "write"),
  permissionController.updatePermission
);

router.delete(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "write"),
  permissionController.deletePermission
);

export default router;
