import { Request } from "express";
import { Op } from "sequelize";

import AuditLog from "../models/auditLogModel";
import User from "../models/userModels";

import { PaginationDto } from "../dto/paginationDTO";

import { FilterUtil } from "../utils/filterUtils";
import { PaginationUtil } from "../utils/paginationUtils";
import { resolveClientIp } from "../utils/resolveAuditUserId";
import { auditLogger } from "../utils/logger";

import { IAuditLogCreation } from "../interfaces/iAuditLog";
import { IAuditLogService } from "../interfaces/iAuditLogService";
import { PaginationResponse } from "../interfaces/iPaginationResponse";

import { MESSAGES } from "../constants/messages";

export class AuditLogService implements IAuditLogService {
  public async log(
    action: string,
    status: "SUCCESS" | "FAILURE",
    req: Request,
    userId?: number,
    metadata?: Record<string, any>
  ): Promise<void> {
    const logData: IAuditLogCreation = {
      action,
      userId,
      status,
      ip: resolveClientIp(req),
      method: req.method,
      url: req.originalUrl,
      metadata,
    };

    auditLogger.info(logData);

    await AuditLog.create(logData);
  }

  public async getAuditLogs(
  pagination: Required<PaginationDto>
): Promise<{
  message: string;
  data: AuditLog[];
  pagination: PaginationResponse;
}> {
  const where = FilterUtil.build(
    pagination.filters
  ) as any;

  if (pagination.search) {
    const search = pagination.search.trim();

    const orConditions: any[] = [
      {
        action: {
          [Op.iLike]: `%${search}%`,
        },
      },
      {
        url: {
          [Op.iLike]: `%${search}%`,
        },
      },
      {
        method: {
          [Op.iLike]: `%${search}%`,
        },
      },
      {
        "$user.name$": {
          [Op.iLike]: `%${search}%`,
        },
      },
      {
        "$user.email$": {
          [Op.iLike]: `%${search}%`,
        },
      },
    ];

    // Search enum status safely
    const upperSearch = search.toUpperCase();

    if (
      upperSearch === "SUCCESS" ||
      upperSearch === "FAILURE"
    ) {
      orConditions.push({
        status: upperSearch,
      });
    }

    // Search by date
    if (!isNaN(Date.parse(search))) {
      const startDate = new Date(search);
      startDate.setHours(0, 0, 0, 0);

      const endDate = new Date(search);
      endDate.setHours(23, 59, 59, 999);

      orConditions.push({
        createdAt: {
          [Op.between]: [
            startDate,
            endDate,
          ],
        },
      });
    }

    where[Op.or] = orConditions;
  }

  const { count, rows } =
    await AuditLog.findAndCountAll({
      where,

      include: [
        {
          model: User,
          as: "user",
          attributes: [
            "id",
            "name",
            "email",
          ],
        },
      ],

      limit: pagination.limit,

      offset:
        PaginationUtil.getOffset(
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
    message:
      MESSAGES.AUDIT_LOG.FETCHED,

    data: rows,

    pagination:
      PaginationUtil.getPaginationResponse(
        pagination.page,
        pagination.limit,
        count
      ),
  };
}
}