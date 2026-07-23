import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config();

const sequelize = new Sequelize(
  process.env.ARCHIVE_DB_NAME as string,
  process.env.ARCHIVE_DB_USER as string,
  process.env.ARCHIVE_DB_PASSWORD as string,
  {
    host: process.env.ARCHIVE_DB_HOST,
    port: Number(process.env.ARCHIVE_DB_PORT),
    dialect: "postgres",

    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },

    logging: false,
  }
);

export default sequelize;
