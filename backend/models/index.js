"use strict";

const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");

const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";

// Lese Datenbank-Konfiguration aus config.json (abhängig von env)
const config = require(path.join(__dirname, "../config/config.json"))[env];

const db = {};

let sequelize;
if (config.use_env_variable) {
  // Wenn Umgebungsvariable für DB-Verbindung verwendet wird
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  // Standard DB-Verbindung über config-Infos
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}

// Alle Modelldateien (ausgenommen diese index.js) aus dem Verzeichnis laden und mit sequelize initialisieren
fs.readdirSync(__dirname)
  .filter((file) => {
    // Alle .js Dateien außer index.js
    return file !== basename && file.endsWith(".js");
  })
  .forEach((file) => {
    const modelImport = require(path.join(__dirname, file));

    // Prüfen, ob exportierte Datei eine Factory-Funktion ist
    if (typeof modelImport !== "function") {
      console.error(`Model ${file} exportiert keine Factory-Funktion!`);
      return;
    }
    // Model mit sequelize Instanz initialisieren
    const model = modelImport(sequelize, Sequelize.DataTypes);

    console.log(`Model geladen: ${model.name}`);

    // Im db Objekt speichern unter Modelname, z.B. Users
    db[model.name] = model;
  });

// Assoziationen setzen, falls in Models definiert
Object.keys(db).forEach((modelName) => {
  if ("associate" in db[modelName]) {
    db[modelName].associate(db);
  }
});

// Sequelize Instanz und Models zum Export hinzufügen
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
