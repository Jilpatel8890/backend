import express from "express";
import { UserController } from "../controller/userController";
import { AuthMiddleware } from "../middleware/authMiddleware";
import { AuthorizationMiddleware } from "../middleware/authorizationMiddleware";
import { validate } from "../middleware/validationMiddleware";
import { createUserSchema, updateUserSchema } from "../validation/userValidation";

const router = express.Router();
const userController = new UserController();

router.get("/me", AuthMiddleware.authenticate, userController.getMyProfile);

router.post(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("User Management", "write"),
  validate(createUserSchema),
  userController.createUser
);

router.get(
  "/",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("User Management", "read"),
  userController.getUsers
);

router.get(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("User Management", "read"),
  userController.getUserById
);

router.put(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("User Management", "write"),
  validate(updateUserSchema),
  userController.updateUser
);

router.delete(
  "/:id",
  AuthMiddleware.authenticate,
  AuthorizationMiddleware.authorize("User Management", "write"),
  userController.deleteUser
);

export default router;
