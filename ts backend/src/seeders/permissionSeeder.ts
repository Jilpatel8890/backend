import Module from "../models/moduleModel";
import Role from "../models/roleModels";
import Permission from "../models/permissionModel";
import { MESSAGES } from "../constants/messages";

export class PermissionSeeder {
  public static async seed(): Promise<void> {
    const userModule = await Module.findOne({ where: { name: "User Management" } });
    const roleModule = await Module.findOne({ where: { name: "Role Management" } });
    const permissionModule = await Module.findOne({ where: { name: "Permission Management" } });
    const accessModule = await Module.findOne({ where: { name: "Access Management" } });
    const adminModule = await Module.findOne({ where: { name: "Admin Management" } });
    const auditLogsModule = await Module.findOne({ where: { name: "Audit Logs" } });

    if (
      !userModule ||
      !roleModule ||
      !permissionModule ||
      !accessModule ||
      !adminModule ||
      !auditLogsModule
    ) {
      throw new Error(MESSAGES.SEEDER.REQUIRED_MODULES_NOT_FOUND);
    }

    const superAdmin = await Role.findOne({ where: { name: "Super Admin" } });
    const admin = await Role.findOne({ where: { name: "Admin" } });
    const user = await Role.findOne({ where: { name: "User" } });

    if (!superAdmin || !admin || !user) {
      throw new Error(MESSAGES.SEEDER.REQUIRED_ROLES_NOT_FOUND);
    }

    const permissionsToSeed = [
      { roleId: superAdmin.id, moduleId: userModule.id, canRead: true, canWrite: true },
      { roleId: superAdmin.id, moduleId: roleModule.id, canRead: true, canWrite: true },
      { roleId: superAdmin.id, moduleId: permissionModule.id, canRead: true, canWrite: true },
      { roleId: superAdmin.id, moduleId: accessModule.id, canRead: true, canWrite: true },
      { roleId: superAdmin.id, moduleId: adminModule.id, canRead: true, canWrite: true },
      { roleId: superAdmin.id, moduleId: auditLogsModule.id, canRead: true, canWrite: false },

      { roleId: admin.id, moduleId: userModule.id, canRead: true, canWrite: true },
      { roleId: admin.id, moduleId: roleModule.id, canRead: true, canWrite: false },
      { roleId: admin.id, moduleId: permissionModule.id, canRead: true, canWrite: false },
      { roleId: admin.id, moduleId: accessModule.id, canRead: true, canWrite: false },
      { roleId: admin.id, moduleId: adminModule.id, canRead: true, canWrite: true },
      { roleId: admin.id, moduleId: auditLogsModule.id, canRead: true, canWrite: false },

      { roleId: user.id, moduleId: userModule.id, canRead: true, canWrite: false },
    ];

    for (const permData of permissionsToSeed) {
      const exists = await Permission.findOne({
        where: { roleId: permData.roleId, moduleId: permData.moduleId },
      });
      if (!exists) {
        await Permission.create(permData);
      }
    }
  }
}
