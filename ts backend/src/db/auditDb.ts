import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config();

const sequelize= new Sequelize(
    process.env.AUDIT_DB_NAME as string,
    process.env.AUDIT_DB_USER as string,
    process.env.AUDIT_DB_PASSWORD as string,
    {
        host: process.env.AUDIT_DB_HOST,
        port: Number(process.env.AUDIT_DB_PORT),
        dialect: "postgres",

        pool: {
            max: 10,
            min: 0,
            acquire: 3000,
            idle: 10000,
        },

    }
);

export default sequelize;