import {
  Request, 
  Response, 
  NextFunction 
} from "express";

import { ProfileService } from "../service/profileService";
import { IRequestUser } from "../interfaces/iRequestUser";
import { UpdateProfileDto } from "../dto/updateProfileDTO";
import { STATUS_CODES } from "../constants/statusCodes";

export class ProfileController {
  private profileService = new ProfileService();

  getProfile = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = (req as IRequestUser).user;

      const result = await this.profileService.getProfile(user.userId);

      res.status(STATUS_CODES.OK).json({
        success: true,

        message: result.message,

        data: result.data,
      });
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = (req as IRequestUser).user;

      const files = req.files as
        | {
            profileImage?: Express.Multer.File[];
          }
        | undefined;

      const result = await this.profileService.updateProfile(
        user.userId,

        Object.assign(new UpdateProfileDto(), req.body),

        files?.profileImage?.[0]
      );

      res.status(STATUS_CODES.OK).json({
        success: true,

        message: result.message,

        data: result.data,
      });
    } catch (error) {
      next(error);
    }
  };
}

export default new ProfileController();
