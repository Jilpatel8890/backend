import express from "express";

import { ModuleController } from "../controller/moduleController";
import { AuthMiddleware } from "../middleware/authMiddleware";
import { AuthorizationMiddleware } from "../middleware/authorizationMiddleware";
import { validate } from "../middleware/validationMiddleware";
import { createModuleSchema, updateModuleSchema } from "../validation/moduleValidation";

const router = express.Router();
const moduleController = new ModuleController();

router.post(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management","write"),
  validate(createModuleSchema),
  moduleController.createModule
);

router.get(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "read"),
  moduleController.getModules
);

router.get(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "read"),
  moduleController.getModuleById
);

router.put(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "write"),
  validate(updateModuleSchema),
  moduleController.updateModule
);

router.delete(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("Permission Management", "write"),
  moduleController.deleteModule
);

export default router;
