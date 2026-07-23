import { Optional } from "sequelize";

export interface OtpAttributes {
  id: number;
  userId: number;
  otp: string;
  expiresAt: Date;
}

export interface OtpCreationAttributes extends Optional<OtpAttributes, "id"> {}
