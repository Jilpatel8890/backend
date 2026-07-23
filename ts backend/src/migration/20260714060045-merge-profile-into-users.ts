import { QueryInterface, DataTypes } from "sequelize";

export default {
  async up(queryInterface: QueryInterface) {

    await queryInterface.addColumn("users", "profileImage", {
      type: DataTypes.TEXT,
      allowNull: true,
    });

    await queryInterface.addColumn("users", "bio", {
      type: DataTypes.TEXT,
      allowNull: true,
    });

    await queryInterface.addColumn("users", "gender", {
      type: DataTypes.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn("users", "dob", {
      type: DataTypes.DATEONLY,
      allowNull: true,
    });

    await queryInterface.addColumn("users", "address", {
      type: DataTypes.TEXT,
      allowNull: true,
    });

    await queryInterface.sequelize.query(`
      UPDATE users
      SET
        "profileImage" = profiles."profileImage",
        bio = profiles.bio,
        gender = profiles.gender,
        dob = profiles.dob,
        address = profiles.address
      FROM profiles
      WHERE profiles."userId" = users.id;
    `);

    await queryInterface.dropTable("profiles");
  },

  async down(queryInterface: QueryInterface) {

    await queryInterface.createTable("profiles", {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      userId: {
        type: DataTypes.INTEGER,
        unique: true,
      },

      profileImage: DataTypes.TEXT,

      bio: DataTypes.TEXT,

      gender: DataTypes.STRING,

      dob: DataTypes.DATEONLY,

      address: DataTypes.TEXT,

      createdAt: DataTypes.DATE,

      updatedAt: DataTypes.DATE,
    });

    await queryInterface.sequelize.query(`
      INSERT INTO profiles
      (
        "userId",
        "profileImage",
        bio,
        gender,
        dob,
        address,
        "createdAt",
        "updatedAt"
      )
      SELECT
        id,
        "profileImage",
        bio,
        gender,
        dob,
        address,
        NOW(),
        NOW()
      FROM users;
    `);

    await queryInterface.removeColumn("users","profileImage");
    await queryInterface.removeColumn("users","bio");
    await queryInterface.removeColumn("users","gender");
    await queryInterface.removeColumn("users","dob");
    await queryInterface.removeColumn("users","address");
  },
};