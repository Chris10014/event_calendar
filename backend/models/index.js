"use strict";

const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");

const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";
const config = require(path.join(__dirname, "../config/config.json"))[env];

const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}

// Modelle laden und initialisieren
fs.readdirSync(__dirname)
  .filter((file) => file !== basename && file.endsWith(".js"))
  .forEach((file) => {
    const modelImport = require(path.join(__dirname, file));
    if (typeof modelImport !== "function") {
      console.error(`Model ${file} exportiert keine Factory-Funktion!`);
      return;
    }
    const model = modelImport(sequelize, Sequelize.DataTypes);
    console.log(`Model geladen: ${model.name}`);
    db[model.name] = model;
  });

// Zuordnungen setzen nur wenn vorhanden
if (db.Users && db.Teams && db.UsersHaveTeams) {
  db.Users.belongsToMany(db.Teams, {
    through: db.UsersHaveTeams,
    foreignKey: "user_id",
    otherKey: "team_id",
  });
  db.Teams.belongsToMany(db.Users, {
    through: db.UsersHaveTeams,
    foreignKey: "team_id",
    otherKey: "user_id",
  });
}
if (db.Roles && db.Users) {
  db.Roles.hasMany(db.Users, { foreignKey: "role_id" });
  db.Users.belongsTo(db.Roles, { foreignKey: "role_id" });
}
if (db.Countries && db.SportEvents) {
  db.Countries.hasMany(db.SportEvents, { foreignKey: "country_id" });
  db.SportEvents.belongsTo(db.Countries, { foreignKey: "country_id" });
}
if (db.Countries && db.Users) {
  db.Countries.hasMany(db.Users, { foreignKey: "country_id" });
  db.Users.belongsTo(db.Countries, { foreignKey: "country_id" });
}
if (db.Countries && db.Teams) {
  db.Countries.hasMany(db.Teams, { foreignKey: "country_id" });
  db.Teams.belongsTo(db.Countries, { foreignKey: "country_id" });
}
if (db.Teams && db.SportEvents) {
  db.Teams.hasMany(db.SportEvents, { foreignKey: "host_id" });
  db.SportEvents.belongsTo(db.Teams, { as: "host", foreignKey: "host_id" });
}
if (db.Users && db.SportEvents) {
  db.Users.hasMany(db.SportEvents, { foreignKey: "owner_id" });
  db.SportEvents.belongsTo(db.Users, { as: "owner", foreignKey: "owner_id" });
}
if (db.SportEvents && db.EventDates) {
  db.SportEvents.hasMany(db.EventDates, { foreignKey: "sport_event_id" });
  db.EventDates.belongsTo(db.SportEvents, { foreignKey: "sport_event_id" });
}
if (db.SportEvents && db.Races) {
  db.SportEvents.hasMany(db.Races, { foreignKey: "sport_event_id" });
  db.Races.belongsTo(db.SportEvents, { foreignKey: "sport_event_id" });
}
if (db.Sports && db.Courses) {
  db.Sports.hasMany(db.Courses, { foreignKey: "sport_id" });
  db.Courses.belongsTo(db.Sports, { foreignKey: "sport_id" });
}
if (db.Sports && db.Races) {
  db.Sports.hasMany(db.Races, { foreignKey: "sport_id", as: "sport" });
  db.Races.belongsTo(db.Sports, { foreignKey: "sport_id", as: "sport" });
}
if (db.Races && db.Courses) {
  db.Races.hasMany(db.Courses, { foreignKey: "race_id" });
  db.Courses.belongsTo(db.Races, { foreignKey: "race_id" });
}

// Custom associate() Funktionen aufrufen
Object.values(db).forEach((model) => {
  if (typeof model.associate === "function") {
    model.associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
