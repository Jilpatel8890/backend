import multer from "multer";
import { MESSAGES } from "../constants/messages";

const storage = multer.memoryStorage();

const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
): void => {
  if (file.fieldname === "profileImage") {
    if (
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/jpg" ||
      file.mimetype === "image/png"
    ) {
      cb(null, true);
      return;
    }

    cb(new Error(MESSAGES.UPLOAD.INVALID_IMAGE));
    return;
  }

  cb(new Error(MESSAGES.UPLOAD.INVALID_FILE));
};

export const upload = multer({
  storage,

  limits: {
    fileSize: 5* 1024 * 1024,
  },

  fileFilter,
});
