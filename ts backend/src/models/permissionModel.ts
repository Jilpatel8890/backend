import { DataTypes, Model } from "sequelize";
import sequelize from "../db/db";
import { PermissionAttribute, PermissionCreationAttribute } from "../interfaces/iPermission";

class Permission
  extends Model<PermissionAttribute, PermissionCreationAttribute>
  implements PermissionAttribute
{
  public id!: number;
  public roleId!: number;
  public moduleId!: number;
  public canRead!: boolean;
  public canWrite!: boolean;

  static associate(models: any) {
    Permission.belongsTo(models.Module, {
      foreignKey: "moduleId",
      as: "module",
    });
    Permission.belongsTo(models.Role, {
      foreignKey: "roleId",
      as: "role",
    });
  }
}

Permission.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    roleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    moduleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    canRead: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    canWrite: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    modelName: "Permission",
    tableName: "permissions",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["roleId", "moduleId"],
      },
    ],
  }
);

export default Permission;
