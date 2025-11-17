const Sequelize = require("sequelize");
const variables = require("../config/variables");

const sequelize = new Sequelize(
  variables.database.database,
  variables.database.user,
  variables.database.password,
  {
    host: variables.database.host,
    port: variables.database.port,
    dialect: variables.database.dialect,
    dialectOptions: {
      ssl: {
        rejectUnauthorized: false,
      },
    },
    define: {
      underscored: true, // <-- globales snake_case für Tabellen und Spalten
    },
  }
);

module.exports = sequelize;
