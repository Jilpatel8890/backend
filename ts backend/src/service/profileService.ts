import User from "../models/userModels";
import Role from "../models/roleModels";

import { UpdateProfileDto } from "../dto/updateProfileDTO";
import { IProfileService } from "../interfaces/iProfileService";

import { MESSAGES } from "../constants/messages";

import cloudinary from "../utils/cloudinary";
import { CloudinaryUpload } from "../utils/cloudinaryUpload";
import { profileLogger } from "../utils/logger";

export class ProfileService implements IProfileService {
  public async getProfile(
    userId: number
  ): Promise<{
    message: string;
    data: User;
  }> {
    const user = await User.findByPk(userId, {
      attributes: {
        exclude: ["password"],
      },
      include: [
        {
          model: Role,
          as: "role",
          attributes: ["id", "name"],
        },
      ],
    });

    if (!user) {
      throw new Error(MESSAGES.USER.USER_NOT_FOUND);
    }

    return {
      message: MESSAGES.PROFILE.FETCHED,
      data: user,
    };
  }

  public async updateProfile(
    userId: number,
    dto: UpdateProfileDto,
    profileImage?: Express.Multer.File
  ): Promise<{
    message: string;
    data: User;
  }> {
    const user = await User.findByPk(userId);

    if (!user) {
      throw new Error(MESSAGES.USER.USER_NOT_FOUND);
    }

    if (profileImage) {
      if (user.profileImage) {
        try {
          const publicId = user.profileImage
            .split("/")
            .slice(-2)
            .join("/")
            .split(".")[0];

          await cloudinary.uploader.destroy(publicId);
        } catch (error) {
          profileLogger.warn({
            event: "PROFILE_IMAGE_DELETE_FAILED",
            userId,
            error,
          });
        }
      }

      const uploadedImage = await CloudinaryUpload.uploadImage(
        profileImage,
        "profile-images"
      );

      user.profileImage = uploadedImage.secure_url;

      profileLogger.info({
        event: "PROFILE_IMAGE_UPLOADED",
        userId,
      });
    }

    user.bio = dto.bio ?? user.bio;
    user.gender = dto.gender ?? user.gender;
    user.address = dto.address ?? user.address;

    if (dto.dob) {
      const dob = new Date(dto.dob);

      if (!isNaN(dob.getTime())) {
        user.dob = dob;
      }
    }

    await user.save();

    const updatedUser = await User.findByPk(userId, {
      attributes: {
        exclude: ["password"],
      },
      include: [
        {
          model: Role,
          as: "role",
          attributes: ["id", "name"],
        },
      ],
    });

    profileLogger.info({
      event: "PROFILE_UPDATED",
      userId,
    });

    return {
      message: MESSAGES.PROFILE.UPDATED,
      data: updatedUser as User,
    };
  }
}