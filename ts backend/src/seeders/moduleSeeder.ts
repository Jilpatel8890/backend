import Module from "../models/moduleModel";

export class ModuleSeeder {
  public static async seed(): Promise<void> {
    const modules = [
      { name: "User Management" },
      { name: "Role Management" },
      { name: "Permission Management" },
      { name: "Access Management" },
      { name: "Admin Management" },
      { name: "Audit Logs" },
    ];

    for (const moduleData of modules) {
      const existingModule = await Module.findOne({
        where: {
          name: moduleData.name,
        },
      });

      if (!existingModule) {
        await Module.create(moduleData);
      }
    }
  }
}
