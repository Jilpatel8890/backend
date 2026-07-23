import Permission from "../models/permissionModel";
import Module from "../models/moduleModel";
import Role from "../models/roleModels";

import { PaginationDto } from "../dto/paginationDTO";
import {
  CreatePermissionDto,
  UpdatePermissionDto,
} from "../dto/permissionDTO";

import { IPermissionService } from "../interfaces/iPermissionService";

import { MESSAGES } from "../constants/messages";

import { auditLogger } from "../utils/logger";
import { PaginationUtil } from "../utils/paginationUtils";

export class PermissionService implements IPermissionService {

  private normalizePermissions(
    canRead: boolean,
    canWrite: boolean
  ): { canRead: boolean; canWrite: boolean } {
    if (canWrite) {
      canRead = true;
    }

    if (!canRead) {
      canWrite = false;
    }

    return { canRead, canWrite };
  }

  private async validateRoleAndModule(
    roleId: number,
    moduleId: number
  ): Promise<void> {
    const role = await Role.findByPk(roleId);

    if (!role) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.VALIDATE_PERMISSION_FAILED,
        reason: "ROLE_NOT_FOUND",
        roleId,
      });

      throw new Error(MESSAGES.PERMISSION.ROLE_NOT_FOUND);
    }

    const module = await Module.findByPk(moduleId);

    if (!module) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.VALIDATE_PERMISSION_FAILED,
        reason: "MODULE_NOT_FOUND",
        moduleId,
      });

      throw new Error(MESSAGES.PERMISSION.MODULE_NOT_FOUND);
    }
  }

  public async createPermission(
    data: CreatePermissionDto
  ): Promise<Permission> {
    await this.validateRoleAndModule(data.roleId, data.moduleId);

    const existing = await Permission.findOne({
      where: {
        roleId: data.roleId,
        moduleId: data.moduleId,
      },
    });

    if (existing) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.CREATE_PERMISSION_FAILED,
        reason: "PERMISSION_ALREADY_EXISTS",
        roleId: data.roleId,
        moduleId: data.moduleId,
      });

      throw new Error(MESSAGES.PERMISSION.ALREADY_EXISTS);
    }

    const permissions = this.normalizePermissions(
      data.canRead,
      data.canWrite
    );

    const permission = await Permission.create({
      roleId: data.roleId,
      moduleId: data.moduleId,
      ...permissions,
    });

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.CREATE_PERMISSION,
      permissionId: permission.id,
      roleId: permission.roleId,
      moduleId: permission.moduleId,
      canRead: permission.canRead,
      canWrite: permission.canWrite,
    });

    return permission;
  }

  public async getPermissions(
    pagination: Required<PaginationDto>
  ): Promise<{
    message: string;
    data: Permission[];
    pagination: any;
  }> {
    const where: any = {};

    if (pagination.search) {
      const { Op } = await import("sequelize");

      where["$module.name$"] = {
        [Op.iLike]: `%${pagination.search}%`,
      };
    }

    const { count, rows } = await Permission.findAndCountAll({
      where,
      include: [
        {
          model: Role,
          as: "role",
          attributes: ["id", "name"],
        },
        {
          model: Module,
          as: "module",
          attributes: ["id", "name"],
        },
      ],
      limit: pagination.limit,
      offset: PaginationUtil.getOffset(
        pagination.page,
        pagination.limit
      ),
      order: [[pagination.sortBy, pagination.sortOrder]],
    });

    return {
      message: MESSAGES.PERMISSION.FETCHED,
      data: rows,
      pagination: PaginationUtil.getPaginationResponse(
        pagination.page,
        pagination.limit,
        count
      ),
    };
  }

  public async getPermissionById(
    permissionId: number
  ): Promise<Permission> {
    const permission = await Permission.findByPk(permissionId, {
      include: [
        {
          model: Role,
          as: "role",
          attributes: ["id", "name"],
        },
        {
          model: Module,
          as: "module",
          attributes: ["id", "name"],
        },
      ],
    });

    if (!permission) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.GET_PERMISSION_FAILED,
        reason: "PERMISSION_NOT_FOUND",
        permissionId,
      });

      throw new Error(MESSAGES.PERMISSION.NOT_FOUND);
    }

    return permission;
  }

  public async updatePermission(
    permissionId: number,
    data: UpdatePermissionDto
  ): Promise<Permission> {
    const permission = await Permission.findByPk(permissionId, {
      include: [
        {
          model: Role,
          as: "role",
          attributes: ["id", "name"],
        },
      ],
    });

    if (!permission) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.UPDATE_PERMISSION_FAILED,
        reason: "PERMISSION_NOT_FOUND",
        permissionId,
      });

      throw new Error(MESSAGES.PERMISSION.NOT_FOUND);
    }

    const role = (permission as any).role;

    if (role?.name === "Super Admin") {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.UPDATE_PERMISSION_FAILED,
        reason: "SUPER_ADMIN_PERMISSION_EDIT_DENIED",
        permissionId,
        roleId: permission.roleId,
      });

      throw new Error("Super Admin permissions cannot be modified.");
    }

    const canRead =
      data.canRead !== undefined
        ? data.canRead
        : permission.canRead;

    const canWrite =
      data.canWrite !== undefined
        ? data.canWrite
        : permission.canWrite;

    const permissions = this.normalizePermissions(
      canRead,
      canWrite
    );

    await permission.update(permissions);

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.UPDATE_PERMISSION,
      permissionId: permission.id,
      roleId: permission.roleId,
      moduleId: permission.moduleId,
      canRead: permission.canRead,
      canWrite: permission.canWrite,
    });

    return permission;
  }

  public async deletePermission(
    permissionId: number
  ): Promise<{ message: string }> {
    const permission = await Permission.findByPk(permissionId);

    if (!permission) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.DELETE_PERMISSION_FAILED,
        reason: "PERMISSION_NOT_FOUND",
        permissionId,
      });

      throw new Error(MESSAGES.PERMISSION.NOT_FOUND);
    }

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.DELETE_PERMISSION,
      permissionId: permission.id,
      roleId: permission.roleId,
      moduleId: permission.moduleId,
    });

    await permission.destroy();

    return {
      message: MESSAGES.PERMISSION.DELETED,
    };
  }
}