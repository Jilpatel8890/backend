import { Router } from "express";

import profileController from "../controller/profileController";

import { AuthMiddleware } from "../middleware/authMiddleware";
import { validate } from "../middleware/validationMiddleware";
import { upload } from "../middleware/uploadMiddleware";
import { updateProfileSchema } from "../validation/profileValidation";

const router = Router();

router.get("/", AuthMiddleware.authenticate, profileController.getProfile);

router.put(
    "/",
    AuthMiddleware.authenticate,
    upload.fields([
        {
            name: "profileImage",
            maxCount: 1,
        },
    ]),
    validate(updateProfileSchema),
    profileController.updateProfile
);

export default router;
