const { Sequelize } = require("sequelize");

// Sequelize obyektini yarat
const sequelize = new Sequelize("node_db", "root", "Rzayev555", {
  host: "localhost",
  dialect: "mysql", // PostgreSQL, SQLite, MSSQL də ola bilər
  logging: false,   // SQL loglarını konsola yazmasın
});

// Bağlantını yoxla
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database bağlantısı uğurla quruldu!");
  } catch (error) {
    console.error("❌ Database bağlantı xətası:", error);
  }
})();

module.exports = sequelize;