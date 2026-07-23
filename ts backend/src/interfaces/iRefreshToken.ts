import { Optional } from "sequelize";

export interface RefreshTokenAttributes {
  id: number;
  userId: number;
  token: string;
}

export interface RefreshTokenCreationAttributes extends Optional<RefreshTokenAttributes, "id"> {}
