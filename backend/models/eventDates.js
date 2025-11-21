"use strict";

const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class EventDates extends Model {}

  EventDates.init(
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
      start: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      end: {
        type: DataTypes.DATE,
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
      modelName: "EventDates",
      tableName: "event_dates",
      timestamps: false,
    }
  );

  return EventDates;
};
