import { DataTypes, Model } from "sequelize";
import sequelize from "../db/db";
import { ModuleAttributes, ModuleCreationAttributes } from "../interfaces/iModule";

class Module extends Model<ModuleAttributes, ModuleCreationAttributes> implements ModuleAttributes {
  public id!: number;
  public name!: string;

  static associate(models: any) {
    Module.hasMany(models.Permission, {
      foreignKey: "moduleId",
      as: "permissions",
    });
  }
}

Module.init(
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
    modelName: "Module",
    tableName: "modules",
    timestamps: true,
  }
);

export default Module;
