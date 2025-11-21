"use strict";

const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Courses extends Model {}

  Courses.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      sport_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      race_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      distance: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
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
      modelName: "Courses",
      tableName: "courses",
      timestamps: false,
    }
  );

  return Courses;
};
