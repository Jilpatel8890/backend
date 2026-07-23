import { DataTypes, Model } from "sequelize";
import Otp from "../models/otpModels";
import sequelize from "../db/db";
import { UserAttributes, UserCreationAttributes } from "../interfaces/iUser";
import Role from "./roleModels";

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public roleId?: number;
  public isVerified!: boolean;
  public profileImage?: string | null;
  public bio?: string | null;
  public gender?: string | null;
  public dob?: Date | null;
  public address?: string | null;

  static associate(models: any) {
    User.belongsTo(models.Role, {
      foreignKey: "roleId",
    });

    User.hasOne(Otp, {
      foreignKey: "userId",
    });

    User.hasMany(models.AuditLog, {
      foreignKey: "userId",
      as: "auditLogs",
    });
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    roleId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    profileImage: {
    type: DataTypes.TEXT,
    allowNull: true,
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    dob: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    timestamps: true,
  }
);

User.belongsTo(Role,{
    foreignKey:"roleId",
    as:"role"
});

export default User;
