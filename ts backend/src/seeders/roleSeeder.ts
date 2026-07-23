import Role from "../models/roleModels";

export class RoleSeeder {
  public static async seed(): Promise<void> {
    const roles = [{ name: "Super Admin" }, { name: "Admin" }, { name: "User" }];

    for (const role of roles) {
      const existingRole = await Role.findOne({ where: { name: role.name } });

      if (!existingRole) {
        await Role.create(role);
      }
    }
  }
}
