const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

// Crear conexión
const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    port: dbConfig.PORT, // <-- IMPORTANTE
    dialect: dbConfig.dialect,
    pool: {
      max: dbConfig.pool.max,
      min: dbConfig.pool.min,
      acquire: dbConfig.pool.acquire,
      idle: dbConfig.pool.idle
    }
  }
);

// Crear objeto db
const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importar el modelo Tutorial
db.tutorials = require("./tutorial.model.js")(sequelize, Sequelize);

module.exports = db;
