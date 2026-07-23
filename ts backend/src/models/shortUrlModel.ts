import { DataTypes, Model } from "sequelize";

import sequelize from "../db/db";

import { IShortUrl, IShortUrlCreation } from "../interfaces/iShortUrl";

class ShortUrl extends Model<IShortUrl, IShortUrlCreation> implements IShortUrl {
  public id!: number;

  public originalUrl!: string;

  public shortCode!: string;
}

ShortUrl.init(
  {
    id: {
      type: DataTypes.INTEGER,

      primaryKey: true,

      autoIncrement: true,
    },

    originalUrl: {
      type: DataTypes.TEXT,

      allowNull: false,
    },

    shortCode: {
      type: DataTypes.STRING,

      allowNull: false,

      unique: true,
    },
  },
  {
    sequelize,

    tableName: "short_urls",

    timestamps: true,
  }
);

export default ShortUrl;
