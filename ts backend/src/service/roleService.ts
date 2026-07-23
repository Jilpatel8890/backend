import Role from "../models/roleModels";

import { PaginationDto } from "../dto/paginationDTO";
import { CreateRoleDto, UpdateRoleDto } from "../dto/roleDTO";

import { IRoleService } from "../interfaces/iRoleService";
import { PaginationResponse } from "../interfaces/iPaginationResponse";

import { FilterUtil } from "../utils/filterUtils";
import { PaginationUtil } from "../utils/paginationUtils";
import { auditLogger } from "../utils/logger";

import { MESSAGES } from "../constants/messages";

export class RoleService implements IRoleService {
  public async createRole(
    data: CreateRoleDto
  ): Promise<Role> {
    const existingRole = await Role.findOne({
      where: {
        name: data.name,
      },
    });

    if (existingRole) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.CREATE_ROLE_FAILED,
        reason: "ROLE_ALREADY_EXISTS",
        roleName: data.name,
      });

      throw new Error(MESSAGES.ROLE.ALREADY_EXISTS);
    }

    const role = await Role.create(data);

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.CREATE_ROLE,
      roleId: role.id,
      roleName: role.name,
    });

    return role;
  }

  public async getRoles(
    pagination: Required<PaginationDto>
  ): Promise<{
    message: string;
    data: Role[];
    pagination: PaginationResponse;
  }> {
    const { Op } = await import("sequelize");

    const where = FilterUtil.build(
      pagination.filters
    ) as any;

    if (pagination.search) {
      where[Op.or] = [
        {
          name: {
            [Op.iLike]: `%${pagination.search}%`,
          },
        },
      ];
    }

    const { count, rows } = await Role.findAndCountAll({
      where,

      limit: pagination.limit,

      offset: PaginationUtil.getOffset(
        pagination.page,
        pagination.limit
      ),

      order: [
        [
          pagination.sortBy,
          pagination.sortOrder,
        ],
      ],
    });

    return {
      message: MESSAGES.ROLE.FETCHED,

      data: rows,

      pagination:
        PaginationUtil.getPaginationResponse(
          pagination.page,
          pagination.limit,
          count
        ),
    };
  }

  public async getRoleById(
    roleId: number
  ): Promise<Role> {
    const role = await Role.findByPk(roleId);

    if (!role) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.GET_ROLE_FAILED,
        reason: "ROLE_NOT_FOUND",
        roleId,
      });

      throw new Error(MESSAGES.ROLE.NOT_FOUND);
    }

    return role;
  }

  public async updateRole(
    roleId: number,
    data: UpdateRoleDto
  ): Promise<Role> {
    const role = await Role.findByPk(roleId);

    if (!role) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.UPDATE_ROLE_FAILED,
        reason: "ROLE_NOT_FOUND",
        roleId,
      });

      throw new Error(MESSAGES.ROLE.NOT_FOUND);
    }

    if (role.name === "Super Admin") {
      throw new Error(
        "Super Admin role cannot be edited."
      );
    }

    if (data.name) {
      const existingRole = await Role.findOne({
        where: {
          name: data.name,
        },
      });

      if (
        existingRole &&
        existingRole.id !== roleId
      ) {
        throw new Error(
          MESSAGES.ROLE.ALREADY_EXISTS
        );
      }
    }

    await role.update(data);

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.UPDATE_ROLE,
      roleId: role.id,
      roleName: role.name,
    });

    return role;
  }

  public async deleteRole(
    roleId: number
  ): Promise<{ message: string }> {
    const role = await Role.findByPk(roleId);

    if (!role) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.DELETE_ROLE_FAILED,
        reason: "ROLE_NOT_FOUND",
        roleId,
      });

      throw new Error(MESSAGES.ROLE.NOT_FOUND);
    }

    if (role.name === "Super Admin") {
      throw new Error(
        "Super Admin role cannot be deleted."
      );
    }

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.DELETE_ROLE,
      roleId: role.id,
      roleName: role.name,
    });

    await role.destroy();

    return {
      message: MESSAGES.ROLE.DELETED,
    };
  }
}