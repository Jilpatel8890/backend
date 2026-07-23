import { Optional } from "sequelize";

export interface IShortUrl {
  id: number;

  originalUrl: string;

  shortCode: string;
}

export interface IShortUrlCreation extends Optional<IShortUrl, "id"> {}
