import { DataTypes, Model } from "sequelize";

import sequelize from "../db/db";
import User from "./userModels";
import { OtpAttributes, OtpCreationAttributes } from "../interfaces/iOtp";

class Otp extends Model<OtpAttributes, OtpCreationAttributes> implements OtpAttributes {
  public id!: number;
  public userId!: number;
  public otp!: string;
  public expiresAt!: Date;

  static associate() {
    Otp.belongsTo(User, {
      foreignKey: "userId",
      as: "user",
    });
  }
}

Otp.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    otp: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Otp",
    tableName: "otps",
    timestamps: true,
  }
);

export default Otp;
