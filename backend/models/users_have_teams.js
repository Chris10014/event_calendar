"use strict";

const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class UsersHaveTeams extends Model {}

  UsersHaveTeams.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      team_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
    },
    {
      sequelize,
      modelName: "UsersHaveTeams",
      tableName: "users_have_teams",
      timestamps: false,
    }
  );

  return UsersHaveTeams;
};
