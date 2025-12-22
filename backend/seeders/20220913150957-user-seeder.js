'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert("users", [
      {
        first_name: "Christoph",
        last_name: "Lansche",
        nickname: "Tristoph",
        email: "lansche@lansche.de",
        gender: "M",
        password:
          "$2b$10$LLOfYK823xPCzo16CojwdOFPFyDfVy5UNrvpoSUfUz4cElUFFW6NK",
        year_of_birth: 1969,
        country_id: 48,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete("Users", null, {});
  }
};
