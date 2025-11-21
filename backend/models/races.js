"use strict";

const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Races extends Model {}

  Races.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      sport_event_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      competition: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
      sport_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      virtual: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Races",
      tableName: "races",
      timestamps: false,
    }
  );

  return Races;
};
