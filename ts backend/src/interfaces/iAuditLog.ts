import { Optional } from "sequelize";

export interface IAuditLog {
  id: number;

  action: string;

  userId?: number;

  status: "SUCCESS" | "FAILURE";

  ip: string;

  method: string;

  url: string;

  metadata?: Record<string, any>;

  createdAt?: Date;

  updatedAt?: Date;
}

export interface IAuditLogCreation extends Optional<
  IAuditLog,
  "id" | "userId" | "metadata" | "createdAt" | "updatedAt"
> {}
