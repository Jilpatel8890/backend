import { UpdateProfileDto } from "../dto/updateProfileDTO";
import User from "../models/userModels";

export interface IProfileService {
  getProfile(
  userId: number
): Promise<{
  message: string;
  data: User;
}>;

updateProfile(
  userId: number,
  dto: UpdateProfileDto,
  profileImage?: Express.Multer.File
): Promise<{
  message: string;
  data: User;
}>;
}