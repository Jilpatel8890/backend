import User from "../models/userModels";

import { CreateUserDto, UpdateUserDto } from "../dto/userDTO";
import { PaginationDto } from "../dto/paginationDTO";

import { ICurrentUser } from "./iCurrentUser";

export interface IUserService {
  createUser(
    data: CreateUserDto,
    currentUser: ICurrentUser
  ): Promise<User>;

  getUserById(targetUserId: number): Promise<User>;

  getMyProfile(userId: number): Promise<User>;

  getUsers(
    pagination: Required<PaginationDto>,
    filter?: {
      roleId?: number;
      isVerified?: boolean;
    }
  ): Promise<{
    message: string;
    data: User[];
    pagination: any;
  }>;

  updateUser(
    targetUserId: number,
    data: UpdateUserDto,
    currentUser: ICurrentUser
  ): Promise<User>;

  deleteUser(
    targetUserId: number,
    currentUser: ICurrentUser
  ): Promise<{
    message: string;
  }>;
}