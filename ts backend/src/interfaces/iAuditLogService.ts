import { Request } from "express";

import { PaginationDto } from "../dto/paginationDTO";

export interface IAuditLogService {
  log(
    action: string,
    status: "SUCCESS" | "FAILURE",
    req: Request,
    userId?: number,
    metadata?: Record<string, any>
  ): Promise<void>;

  getAuditLogs(
    pagination: Required<PaginationDto>
  ): Promise<{
    message: string;
    data: any;
    pagination: any;
  }>;
}