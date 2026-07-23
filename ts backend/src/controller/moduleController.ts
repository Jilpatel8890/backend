import {
  Request, 
  Response, 
  NextFunction 
} from "express";

import { ModuleService } from "../service/moduleService";
import { PaginationUtil } from "../utils/paginationUtils";
import { STATUS_CODES } from "../constants/statusCodes";

export class ModuleController {
  private readonly moduleService = new ModuleService();

  createModule = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const module = await this.moduleService.createModule(req.body);

      res.status(STATUS_CODES.CREATED).json({
        success: true,
        data: module,
      });
    } catch (error) {
      next(error);
    }
  };

  getModules = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {

    try {
      const modules = await this.moduleService.getModules(
        PaginationUtil.getPaginationOptions(
          req.query, [
            "id", 
            "name", 
            "createdAt", 
            "updatedAt"
          ]
        )
      );

      res.status(STATUS_CODES.OK).json({
        success: true,
        message: modules.message,
        data: modules.data,
        pagination: modules.pagination,
      });
    } catch (error) {
      next(error);
    }
  };

  getModuleById = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const module = await this.moduleService.getModuleById(Number(req.params.id));

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: module,
      });
    } catch (error) {
      next(error);
    }
  };

  updateModule = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {

      const module = await this.moduleService.updateModule(
        Number(req.params.id), 
        req.body
      );

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: module,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteModule = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.moduleService.deleteModule(Number(req.params.id));

      res.status(STATUS_CODES.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
