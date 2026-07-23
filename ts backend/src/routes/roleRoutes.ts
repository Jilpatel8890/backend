import express from "express";
import { RoleController } from "../controller/roleController";
import { AuthMiddleware } from "../middleware/authMiddleware";
import { AuthorizationMiddleware } from "../middleware/authorizationMiddleware";
import { validate } from "../middleware/validationMiddleware";
import { createRoleSchema, updateRoleSchema } from "../validation/roleValidation";

const router = express.Router();
const roleController = new RoleController();

router.post(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Role Management", "write"),
  validate(createRoleSchema),
  roleController.createRole
);

router.get(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Role Management", "read"),
  roleController.getRoles
);

router.get(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Role Management", "read"),
  roleController.getRoleById
);

router.put(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Role Management", "write"),
  validate(updateRoleSchema),
  roleController.updateRole
);

router.delete(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Role Management", "write"),
  roleController.deleteRole
);

export default router;
