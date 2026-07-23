import { DataTypes, Model } from "sequelize";
import sequelize from "../db/db";
import { RoleAttributes, RoleCreationAttributes } from "../interfaces/iRole";

class Role extends Model<RoleAttributes, RoleCreationAttributes> implements RoleAttributes {
  public id!: number;
  public name!: string;

  static associate(models: any) {
    Role.hasMany(models.User, {
      foreignKey: "roleId",
      as: "users",
    });
    Role.hasMany(models.Permission, {
      foreignKey: "roleId",
      as: "permissions",
    });
  }
}

Role.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: "Role",
    tableName: "roles",
    timestamps: true,
  }
);

export default Role;
