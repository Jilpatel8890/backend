import {
  Request, 
  Response, 
  NextFunction 
} from "express";

import { RoleService } from "../service/roleService";
import { PaginationUtil } from "../utils/paginationUtils";
import { STATUS_CODES } from "../constants/statusCodes";

export class RoleController {
  private readonly roleService = new RoleService();

  createRole = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const role = await this.roleService.createRole(req.body);

      res.status(STATUS_CODES.CREATED).json({
        success: true,
        data: role,
      });
    } catch (error) {
      next(error);
    }
  };

  getRoles = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const roles = await this.roleService.getRoles(
        PaginationUtil.getPaginationOptions(req.query, ["id", "name"])
      );

      res.status(STATUS_CODES.OK).json({
        success: true,
        message: roles.message,
        data: roles.data,
        pagination: roles.pagination,
      });
    } catch (error) {
      next(error);
    }
  };

  getRoleById =  async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const role = await this.roleService.getRoleById(Number(req.params.id));

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: role,
      });
    } catch (error) {
      next(error);
    }
  };

  updateRole = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const role = await this.roleService.updateRole(Number(req.params.id), req.body);

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: role,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteRole = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.roleService.deleteRole(Number(req.params.id));

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
