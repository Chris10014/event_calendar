"use strict";

const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Countries extends Model {}

  Countries.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      country_code: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone_code: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      country_name_en: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      country_name_de: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      alpha_3: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      continent_code: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      continent_name_en: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      continent_name_de: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Countries",
      tableName: "countries",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Countries;
};
