import Module from "../models/moduleModel";
import { PaginationDto } from "../dto/paginationDTO";
import { CreateModuleDto, UpdateModuleDto } from "../dto/moduleDTO";
import Role from "../models/roleModels";
import Permission from "../models/permissionModel";
import { IModuleService } from "../interfaces/iModuleService";
import { MESSAGES } from "../constants/messages";
import { auditLogger } from "../utils/logger";
import { PaginationUtil } from "../utils/paginationUtils";

export class ModuleService implements IModuleService {
  public async createModule(data: CreateModuleDto): Promise<Module> {
    const existing = await Module.findOne({
      where: {
        name: data.name,
      },
    });

    if (existing) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.CREATE_MODULE_FAILED,
        reason: "MODULE_ALREADY_EXISTS",
        moduleName: data.name,
      });

      throw new Error(MESSAGES.MODULE.ALREADY_EXISTS);
    }

    const module = await Module.create(data);

    const roles = await Role.findAll();

    await Permission.bulkCreate(
      roles.map((role) => ({
        roleId: role.id,
        moduleId: module.id,
        canRead: false,
        canWrite: false,
      }))
    );

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.CREATE_MODULE,
      moduleId: module.id,
      moduleName: module.name,
    });

    return module;
  }

  public async getModules(
    pagination: Required<PaginationDto>
  ): Promise<{
    message: string;
    data: Module[];
    pagination: any;
  }> {
    const where: any = {};

    if (pagination.search) {
      const { Op } = await import("sequelize");

      where.name = {
        [Op.iLike]: `%${pagination.search}%`,
      };
    }

    const { count, rows } = await Module.findAndCountAll({
      where,
      limit: pagination.limit,
      offset: PaginationUtil.getOffset(
        pagination.page,
        pagination.limit
      ),
      order: [[pagination.sortBy, pagination.sortOrder]],
    });

    return {
      message: MESSAGES.MODULE.FETCHED,
      data: rows,
      pagination: PaginationUtil.getPaginationResponse(
        pagination.page,
        pagination.limit,
        count
      ),
    };
  }

  public async getModuleById(moduleId: number): Promise<Module> {
    const module = await Module.findByPk(moduleId);

    if (!module) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.GET_MODULE_FAILED,
        reason: "MODULE_NOT_FOUND",
        moduleId,
      });

      throw new Error(MESSAGES.MODULE.NOT_FOUND);
    }

    return module;
  }

  public async updateModule(
    moduleId: number,
    data: UpdateModuleDto
  ): Promise<Module> {
    const module = await Module.findByPk(moduleId);

    if (!module) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.UPDATE_MODULE_FAILED,
        reason: "MODULE_NOT_FOUND",
        moduleId,
      });

      throw new Error(MESSAGES.MODULE.NOT_FOUND);
    }

    if (data.name) {
      const existingModule = await Module.findOne({
        where: {
          name: data.name,
        },
      });

      if (existingModule && existingModule.id !== moduleId) {
        auditLogger.warn({
          action: MESSAGES.AUDIT_ACTIONS.UPDATE_MODULE_FAILED,
          reason: "MODULE_ALREADY_EXISTS",
          moduleId,
          moduleName: data.name,
        });

        throw new Error(MESSAGES.MODULE.ALREADY_EXISTS);
      }
    }

    await module.update(data);

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.UPDATE_MODULE,
      moduleId: module.id,
      moduleName: module.name,
    });

    return module;
  }

  public async deleteModule(
    moduleId: number
  ): Promise<{ message: string }> {
    const module = await Module.findByPk(moduleId);

    if (!module) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.DELETE_MODULE_FAILED,
        reason: "MODULE_NOT_FOUND",
        moduleId,
      });

      throw new Error(MESSAGES.MODULE.NOT_FOUND);
    }

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.DELETE_MODULE,
      moduleId: module.id,
      moduleName: module.name,
    });

    await module.destroy();

    return {
      message: MESSAGES.MODULE.DELETED,
    };
  }
}