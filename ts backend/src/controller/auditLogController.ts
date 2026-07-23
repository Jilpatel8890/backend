import {
  Request, 
  Response, 
  NextFunction 
} from "express";

import { AuditLogService } from "../service/auditLogService";
import { PaginationUtil } from "../utils/paginationUtils";
import { AuditLogDto } from "../dto/auditLogDTO";
import { STATUS_CODES } from "../constants/statusCodes";

export class AuditLogController {
  
  private auditLogService = new AuditLogService();

  getAuditLogs = async (
    req: Request, 
    res: Response, 
    next: NextFunction
  ): Promise<void> => {

    try {

      const result = await this.auditLogService.getAuditLogs(
        PaginationUtil.getPaginationOptions(
          req.query,
          [
            "action",
            "status",
            "userId",
            "createdAt",
            "method",
            "url",
          ],
          "createdAt"
        )
      );

      res.status(STATUS_CODES.OK).json({
        success: true,

        message: result.message,

        data: result.data,

        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  };
}

export default new AuditLogController();
