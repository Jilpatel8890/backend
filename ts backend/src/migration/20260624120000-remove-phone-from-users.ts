import { DataTypes, QueryInterface } from "sequelize";

export async function up({ context: queryInterface }: { context: QueryInterface }): Promise<void> {
  const tableDescription = await queryInterface.describeTable("users");
  if (tableDescription["phone"]) {
    await queryInterface.removeColumn("users", "phone");
  }
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  const tableDescription = await queryInterface.describeTable("users");
  if (!tableDescription["phone"]) {
    await queryInterface.addColumn("users", "phone", {
      type: DataTypes.STRING,
      allowNull: true,
    });
  }
}
