import { Optional } from "sequelize";

export interface PermissionAttribute {
  id: number;
  roleId: number;
  moduleId: number;
  canRead: boolean;
  canWrite: boolean;
}

export interface PermissionCreationAttribute extends Optional<PermissionAttribute, "id"> {}
