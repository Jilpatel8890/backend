export class AuditLogDto {
  page?: number;

  limit?: number;

  search?: string;

  userId?: number;

  action?: string;

  status?: "SUCCESS" | "FAILURE";

  fromDate?: string;

  toDate?: string;

  sortBy?: "createdAt" | "action" | "status" | "userId";

  sortOrder?: "ASC" | "DESC";
}
