import {
  Request, 
  Response, 
  NextFunction 
} from "express";

import { PermissionService } from "../service/permissionService";
import { PaginationUtil } from "../utils/paginationUtils";
import { STATUS_CODES } from "../constants/statusCodes";

export class PermissionController {
  private readonly permissionService = new PermissionService();

  createPermission = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const permission = await this.permissionService.createPermission(req.body);
      res.status(STATUS_CODES.CREATED).json({
        success: true,
        data: permission,
      });
    } catch (error) {
      next(error);
    }
  };

  getPermissions = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {

    try {
      const permissions = await this.permissionService.getPermissions(
        PaginationUtil.getPaginationOptions(req.query, [
          "id",
          "roleId",
          "moduleId",
          "canRead",
          "canWrite",
          "createdAt",
          "updatedAt",
        ])
      );
      res.status(STATUS_CODES.OK).json({
        success: true,
        message: permissions.message,
        data: permissions.data,
        pagination: permissions.pagination,
      });
    } catch (error) {
      next(error);
    }
  };

  getPermissionById = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const permission = await this.permissionService.getPermissionById(Number(req.params.id));
      res.status(STATUS_CODES.OK).json({
        success: true,
        data: permission,
      });
    } catch (error) {
      next(error);
    }
  };

  updatePermission = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const permission = await this.permissionService.updatePermission(
        Number(req.params.id),
        req.body
      );
      res.status(STATUS_CODES.OK).json({
        success: true,
        data: permission,
      });
    } catch (error) {
      next(error);
    }
  };

  deletePermission = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.permissionService.deletePermission(Number(req.params.id));
      res.status(STATUS_CODES.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
