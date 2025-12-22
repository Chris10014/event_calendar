const { sequelize } = require("../models");
const path = require("path");

const seeders = [
  // Basis-Tabelle zuerst
  { file: "20220813142621-country-seeder.js", table: "countries" },
  // dann Tabellen, die auf countries verweisen
  { file: "20220817150315-team-seeder.js", table: "teams" },
  { file: "20220913150957-user-seeder.js", table: "users" },
  // dann weitere Tabellen
  { file: "20220909194555-sport-seeder.js", table: "sports" },
  { file: "20220829153551-role-seeder.js", table: "roles" },
];

async function runSeedersInOrder() {
  const queryInterface = sequelize.getQueryInterface();

  try {
    console.log("=== SEEDER ORCHESTRATOR START ===");

    for (const { file, table } of seeders) {
      console.log(`\nClearing table: ${table}`);

      // Alle Zeilen löschen (respektiert FKs)
      await queryInterface.bulkDelete(table, null, {});

      // Auto-Increment explizit zurücksetzen
      await queryInterface.sequelize.query(
        `ALTER TABLE \`${table}\` AUTO_INCREMENT = 1;`
      );

      console.log(`Running seeder: ${file}`);
      const seeder = require(path.join(__dirname, file));
      await seeder.up(queryInterface, sequelize);
      console.log(`Seeder completed: ${file}`);
    }

    console.log("\n=== ALL SEEDERS SUCCESSFUL ===");
    process.exit(0);
  } catch (error) {
    console.error(`ERROR in ${error.path || "unknown"}:`, error);
    process.exit(1);
  }
}

runSeedersInOrder();
