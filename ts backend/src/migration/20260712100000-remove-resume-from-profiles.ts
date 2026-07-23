import { DataTypes, QueryInterface } from "sequelize";

export async function up({ context: queryInterface }: { context: QueryInterface }): Promise<void> {
  const tableDescription = await queryInterface.describeTable("profiles");
  if (tableDescription["resume"]) {
    await queryInterface.removeColumn("profiles", "resume");
  }
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  const tableDescription = await queryInterface.describeTable("profiles");
  if (!tableDescription["resume"]) {
    await queryInterface.addColumn("profiles", "resume", {
      type: DataTypes.TEXT,
      allowNull: true,
    });
  }
}
