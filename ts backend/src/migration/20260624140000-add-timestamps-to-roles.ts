import { DataTypes, QueryInterface, Sequelize } from "sequelize";

export async function up({ context: queryInterface }: { context: QueryInterface }): Promise<void> {
  const tableDescription = await queryInterface.describeTable("roles");

  if (!tableDescription["createdAt"]) {
    await queryInterface.addColumn("roles", "createdAt", {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    });
  }

  if (!tableDescription["updatedAt"]) {
    await queryInterface.addColumn("roles", "updatedAt", {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    });
  }
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  const tableDescription = await queryInterface.describeTable("roles");

  if (tableDescription["createdAt"]) {
    await queryInterface.removeColumn("roles", "createdAt");
  }

  if (tableDescription["updatedAt"]) {
    await queryInterface.removeColumn("roles", "updatedAt");
  }
}
