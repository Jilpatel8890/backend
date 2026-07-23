import { Optional } from "sequelize";

export interface ModuleAttributes {
  id: number;
  name: string;
}

export interface ModuleCreationAttributes extends Optional<ModuleAttributes, "id"> {}
