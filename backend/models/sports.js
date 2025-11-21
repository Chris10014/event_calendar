"use strict";

const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Sports extends Model {}

  Sports.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      sport_de: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      sport_en: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      multisport: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      verb_de: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      verb_en: {
        type: DataTypes.STRING,
        allowNull: true,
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
      modelName: "Sports",
      tableName: "sports",
      timestamps: false,
    }
  );

  return Sports;
};
