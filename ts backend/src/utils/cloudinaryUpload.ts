import streamifier from "streamifier";
import cloudinary from "../utils/cloudinary";

export class CloudinaryUpload {
  static uploadImage(file: Express.Multer.File, folder: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "image",
        },

        (error, result) => {
          if (error) {
            reject(error);
            return;
          }

          resolve(result);
        }
      );

      streamifier.createReadStream(file.buffer).pipe(stream);
    });
  }

  static uploadPdf(file: Express.Multer.File, folder: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "raw",
        },

        (error, result) => {
          if (error) {
            reject(error);
            return;
          }

          resolve(result);
        }
      );

      streamifier.createReadStream(file.buffer).pipe(stream);
    });
  }
}
