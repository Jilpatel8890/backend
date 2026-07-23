import { DataTypes, Model } from "sequelize";
import User from "./userModels";
import sequelize from "../db/db";

import { IAuditLog, IAuditLogCreation } from "../interfaces/iAuditLog";

class AuditLog extends Model<IAuditLog, IAuditLogCreation> implements IAuditLog {
  public id!: number;

  public action!: string;

  public userId?: number;

  public status!: "SUCCESS" | "FAILURE";

  public ip!: string;

  public method!: string;

  public url!: string;

  public metadata?: Record<string, any>;

  public readonly createdAt!: Date;

  public readonly updatedAt!: Date;

  static associate(models: any) {
    AuditLog.belongsTo(models.User, {
      foreignKey: "userId",
      as: "user",
    });
  }
}

AuditLog.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM("SUCCESS", "FAILURE"),
      allowNull: false,
    },

    ip: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    method: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "audit_logs",
    timestamps: true,
  }
);

export default AuditLog;
