import {
  Request, 
  Response, 
  NextFunction 
} from "express";

import { UserService } from "../service/userService";
import { IRequestUser } from "../interfaces/iRequestUser";
import { PaginationUtil } from "../utils/paginationUtils";
import { STATUS_CODES } from "../constants/statusCodes";

export class UserController {
  private readonly userService = new UserService();

  createUser = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await this.userService.createUser(req.body, (req as IRequestUser).user);

      res.status(STATUS_CODES.CREATED).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };

  getUsers = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const users = await this.userService.getUsers(
        PaginationUtil.getPaginationOptions(req.query, [
          "id",
          "name",
          "email",
          "roleId",
          "isVerified",
          "createdAt",
          "updatedAt",
        ])
      );

      res.status(STATUS_CODES.OK).json({
        success: true,
        message: users.message,
        data: users.data,
        pagination: users.pagination,
      });
    } catch (error) {
      next(error);
    }
  };

  getUserById = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await this.userService.getUserById(Number(req.params.id));

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };

  getMyProfile = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await this.userService.getMyProfile((req as IRequestUser).user.userId);

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await this.userService.updateUser(
        Number(req.params.id),
        req.body,
        (req as IRequestUser).user
      );

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteUser = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.userService.deleteUser(
        Number(req.params.id),
        (req as IRequestUser).user
      );

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
