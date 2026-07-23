import express from "express";

import { AuthController } from "../controller/authController";
import { validate } from "../middleware/validationMiddleware";
import {
  signupSchema,
  loginSchema,
  verifyOtpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  resendOtpSchema

} from "../validation/authValidation";

const router = express.Router();

const authController = new AuthController();

router.post("/signup", validate(signupSchema), authController.signup);

router.post("/login", validate(loginSchema), authController.login);

router.post("/verify-otp", validate(verifyOtpSchema), authController.verifyOtp);

router.post("/forgot-password", validate(forgotPasswordSchema), authController.forgotPassword);

router.post("/reset-password", validate(resetPasswordSchema), authController.resetPassword);

router.post("/refresh-token", authController.refreshToken);

router.post("/logout", authController.logout);

router.post(
  "/resend-otp",
  validate(resendOtpSchema),
  authController.resendOtp
);

export default router;
