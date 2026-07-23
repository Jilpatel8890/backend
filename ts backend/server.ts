import dotenv from "dotenv";
import express, { Application } from "express";
import sequelize from "./src/db/db";
import User from "./src/models/userModels";
import Role from "./src/models/roleModels";
import Module from "./src/models/moduleModel";
import Permission from "./src/models/permissionModel";
import ShortUrl from "./src/models/shortUrlModel";
import AuditLog from "./src/models/auditLogModel";
import authRoutes from "./src/routes/authRoutes";
import userRoutes from "./src/routes/userRoutes";
import cookieParser from "cookie-parser";
import roleRoutes from "./src/routes/roleRoutes";
import moduleRoutes from "./src/routes/moduleRoutes";
import permissionRoutes from "./src/routes/permissionRoutes";
import shortUrlRoutes from "./src/routes/shortUrlRoutes";
import profileRoutes from "./src/routes/profileRoutes";
import { ErrorMiddleware } from "./src/middleware/errorMiddleware";
import { RoleSeeder } from "./src/seeders/roleSeeder";
import { ModuleSeeder } from "./src/seeders/moduleSeeder";
import { PermissionSeeder } from "./src/seeders/permissionSeeder";
import { LoggerMiddleware } from "./src/middleware/loggerMiddleware";
import { encryptionMiddleware } from "./src/middleware/encryptionMiddleware";
import { AuditWorker } from "./src/worker/auditWorker";
// import { migrator } from "./src/db/migrator";
import auditLogRoutes from "./src/routes/auditLogRoutes";
import { ActivityMiddleware } from "./src/middleware/activityMiddleware";
import cors from "cors";

dotenv.config();

const app: Application = express();

app.set("trust proxy", true);
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, 
  })
);

app.use(LoggerMiddleware.requestLogger);
app.use(ActivityMiddleware.activityLogger);

// app.use(encryptionMiddleware);

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/roles", roleRoutes);
app.use("/modules", moduleRoutes);
app.use("/permissions", permissionRoutes);
app.use("/audit-logs", auditLogRoutes);
app.use("/profile", profileRoutes);
app.use("/", shortUrlRoutes);

app.use(ErrorMiddleware.handle);

const PORT: number = Number(process.env.PORT) || 3000;

const startServer = async (): Promise<void> => {
  try {
    const models = { User, Role, Module, Permission, ShortUrl, AuditLog};

    User.associate(models);
    Role.associate(models);
    Module.associate(models);
    Permission.associate(models);
    AuditLog.associate(models);

    await sequelize.authenticate();
    // await migrator.up();
    console.log("✅ PostgreSQL Connected");

    await sequelize.sync({ alter: true });
    console.log("✅ Tables Synced");

    await RoleSeeder.seed();
    await ModuleSeeder.seed();
    await PermissionSeeder.seed();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

    AuditWorker.start();
  } catch (error) {
    console.error("❌ Database Error:", error);
  }
};

startServer();
