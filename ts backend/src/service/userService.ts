import { HashUtil } from "../utils/hashUtil";

import User from "../models/userModels";
import Role from "../models/roleModels";

import { FilterUtil } from "../utils/filterUtils";

import { CreateUserDto, UpdateUserDto } from "../dto/userDTO";
import { PaginationDto } from "../dto/paginationDTO";

import { MESSAGES } from "../constants/messages";

import { ICurrentUser } from "../interfaces/iCurrentUser";
import { IUserService } from "../interfaces/iUserService";
import { PaginationResponse } from "../interfaces/iPaginationResponse";

import { auditLogger } from "../utils/logger";
import { PaginationUtil } from "../utils/paginationUtils";

export class UserService implements IUserService {
  public async createUser(
    data: CreateUserDto,
    currentUser: ICurrentUser
  ): Promise<User> {
    const adminRole = await Role.findOne({
      where: {
        name: "Admin",
      },
    });

    if (!adminRole) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.CREATE_USER_FAILED,
        reason: "ADMIN_ROLE_NOT_FOUND",
      });

      throw new Error(
        MESSAGES.USER.ADMIN_ROLE_NOT_FOUND
      );
    }

    const role = await Role.findByPk(
      data.roleId
    );

    if (!role) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.CREATE_USER_FAILED,
        reason: "INVALID_ROLE",
        roleId: data.roleId,
      });

      throw new Error(
        MESSAGES.USER.INVALID_ROLE
      );
    }

    if (role.name === "Super Admin") {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.CREATE_USER_FAILED,
        reason:
          "SUPER_ADMIN_CREATION_ATTEMPT",
      });

      throw new Error(
        MESSAGES.USER
          .SUPER_ADMIN_CANNOT_BE_CREATED
      );
    }

    if (
      Number(currentUser.roleId) ===
        Number(adminRole.id) &&
      role.name !== "User"
    ) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.CREATE_USER_FAILED,
        reason: "ADMIN_CREATE_NON_USER",
        actorId: currentUser.userId,
      });

      throw new Error(
        MESSAGES.USER.ADMIN_CAN_CREATE_ONLY_USER
      );
    }

    const existingUser =
      await User.findOne({
        where: {
          email: data.email,
        },
      });

    if (existingUser) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.CREATE_USER_FAILED,
        reason: "EMAIL_ALREADY_EXISTS",
        email: data.email,
      });

      throw new Error(
        MESSAGES.AUTH.EMAIL_ALREADY_EXISTS
      );
    }

    const hashedPassword =
      await HashUtil.hashPassword(
        data.password
      );

    const user = await User.create({
      ...data,

      password: hashedPassword,

      profileImage: "",

      bio: null,

      gender: null,

      dob: null,

      address: null,
    });

    auditLogger.info({
      action:
        MESSAGES.AUDIT_ACTIONS.CREATE_USER,

      actorId: currentUser.userId,

      ip: currentUser.ip,

      targetUserId: user.id,

      roleId: user.roleId,

      email: user.email,
    });

    return user;
  }

  public async getUserById(
    targetUserId: number
  ): Promise<User> {
    const user = await User.findByPk(
      targetUserId,
      {
        include: [
          {
            model: Role,
            as: "role",
            attributes: [
              "id",
              "name",
            ],
          },
        ],
      }
    );

    if (!user) {
      auditLogger.warn({
        action:
          MESSAGES.AUDIT_ACTIONS.GET_USER_FAILED,

        reason: "USER_NOT_FOUND",

        targetUserId,
      });

      throw new Error(
        MESSAGES.USER.USER_NOT_FOUND
      );
    }

    return user;
  }

  public async getMyProfile(
    userId: number
  ): Promise<User> {
    const user = await User.findByPk(
      userId,
      {
        include: [
          {
            model: Role,
            as: "role",
            attributes: [
              "id",
              "name",
            ],
          },
        ],
      }
    );

    if (!user) {
      auditLogger.warn({
        action:
          MESSAGES.AUDIT_ACTIONS
            .GET_PROFILE_FAILED,

        reason: "USER_NOT_FOUND",

        userId,
      });

      throw new Error(
        MESSAGES.USER.USER_NOT_FOUND
      );
    }

    return user;
  }

  public async getUsers(
    pagination: Required<PaginationDto>
  ): Promise<{
    message: string;
    data: User[];
    pagination: PaginationResponse;
  }> {
    const { Op } = await import(
      "sequelize"
    );

    const where =
      FilterUtil.build(
        pagination.filters
      ) as any;

    if (pagination.search) {
      const search =
        pagination.search.trim();

      const orConditions: any[] = [
        {
          name: {
            [Op.iLike]: `%${search}%`,
          },
        },
        {
          email: {
            [Op.iLike]: `%${search}%`,
          },
        },
        {
          "$role.name$": {
            [Op.iLike]: `%${search}%`,
          },
        },
      ];

      if (
        search.toLowerCase() ===
        "active"
      ) {
        orConditions.push({
          isVerified: true,
        });
      }

      if (
        search.toLowerCase() ===
        "inactive"
      ) {
        orConditions.push({
          isVerified: false,
        });
      }

      where[Op.or] = orConditions;
    }

    const { count, rows } =
      await User.findAndCountAll({
        where,

        limit: pagination.limit,

        offset:
          PaginationUtil.getOffset(
            pagination.page,
            pagination.limit
          ),

        include: [
          {
            model: Role,
            as: "role",
            attributes: [
              "id",
              "name",
            ],
          },
        ],

        order: [
          [
            pagination.sortBy,
            pagination.sortOrder,
          ],
        ],
      });

    return {
      message: MESSAGES.USER.FETCHED,

      data: rows,

      pagination:
        PaginationUtil.getPaginationResponse(
          pagination.page,
          pagination.limit,
          count
        ),
    };
  }

    public async updateUser(
    targetUserId: number,
    data: UpdateUserDto,
    currentUser: ICurrentUser
  ): Promise<User> {
    const targetUser = await User.findByPk(targetUserId);

    if (!targetUser) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.UPDATE_USER_FAILED,
        reason: "USER_NOT_FOUND",
        targetUserId,
      });

      throw new Error(MESSAGES.USER.USER_DOES_NOT_EXIST);
    }

    const adminRole = await Role.findOne({
      where: {
        name: "Admin",
      },
    });

    const userRole = await Role.findOne({
      where: {
        name: "User",
      },
    });

    const superAdminRole = await Role.findOne({
      where: {
        name: "Super Admin",
      },
    });

    if (
      Number(currentUser.roleId) === Number(adminRole?.id) &&
      Number(targetUser.roleId) !== Number(userRole?.id)
    ) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.UPDATE_USER_FAILED,
        reason: "ADMIN_UPDATE_NON_USER",
        actorId: currentUser.userId,
        targetUserId,
      });

      throw new Error(
        MESSAGES.USER.ADMIN_CAN_ONLY_UPDATE_USERS
      );
    }

    if (
      superAdminRole &&
      Number(targetUser.roleId) === Number(superAdminRole.id)
    ) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.UPDATE_USER_FAILED,
        reason: "SUPER_ADMIN_EDIT_ATTEMPT",
        actorId: currentUser.userId,
        targetUserId,
      });

      throw new Error(
        MESSAGES.USER.SUPER_ADMIN_CANNOT_BE_EDITED
      );
    }

    if (data.email) {
      const existingUser = await User.findOne({
        where: {
          email: data.email,
        },
      });

      if (
        existingUser &&
        existingUser.id !== targetUserId
      ) {
        throw new Error(
          MESSAGES.AUTH.EMAIL_ALREADY_EXISTS
        );
      }
    }

    if (data.roleId) {
      const role = await Role.findByPk(data.roleId);

      if (!role) {
        throw new Error(
          MESSAGES.USER.INVALID_ROLE
        );
      }

      if (role.name === "Super Admin") {
        throw new Error(
          MESSAGES.USER.SUPER_ADMIN_CANNOT_BE_CREATED
        );
      }
    }

    if (data.password) {
      data.password = await HashUtil.hashPassword(
        data.password
      );
    }

    await targetUser.update(data);

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.UPDATE_USER,
      actorId: currentUser.userId,
      ip: currentUser.ip,
      targetUserId,
    });

    return targetUser;
  }

  public async deleteUser(
    targetUserId: number,
    currentUser: ICurrentUser
  ): Promise<{ message: string }> {
    const targetUser = await User.findByPk(targetUserId);

    if (!targetUser) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.DELETE_USER_FAILED,
        reason: "USER_NOT_FOUND",
        targetUserId,
      });

      throw new Error(MESSAGES.USER.USER_DOES_NOT_EXIST);
    }

    const adminRole = await Role.findOne({
      where: {
        name: "Admin",
      },
    });

    const userRole = await Role.findOne({
      where: {
        name: "User",
      },
    });

    const superAdminRole = await Role.findOne({
      where: {
        name: "Super Admin",
      },
    });

    if (
      Number(currentUser.roleId) === Number(adminRole?.id) &&
      Number(targetUser.roleId) !== Number(userRole?.id)
    ) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.DELETE_USER_FAILED,
        reason: "ADMIN_DELETE_NON_USER",
        actorId: currentUser.userId,
        targetUserId,
      });

      throw new Error(
        MESSAGES.USER.ADMIN_CAN_ONLY_DELETE_USERS
      );
    }

    if (
      superAdminRole &&
      Number(targetUser.roleId) === Number(superAdminRole.id)
    ) {
      auditLogger.warn({
        action: MESSAGES.AUDIT_ACTIONS.DELETE_USER_FAILED,
        reason: "SUPER_ADMIN_DELETE_ATTEMPT",
        actorId: currentUser.userId,
        targetUserId,
      });

      throw new Error(
        MESSAGES.USER.SUPER_ADMIN_CANNOT_BE_DELETED
      );
    }

    await User.destroy({
      where: {
        id: targetUserId,
      },
    });

    auditLogger.info({
      action: MESSAGES.AUDIT_ACTIONS.DELETE_USER,
      actorId: currentUser.userId,
      ip: currentUser.ip,
      targetUserId,
    });

    return {
      message: MESSAGES.USER.DELETED,
    };
  }
}