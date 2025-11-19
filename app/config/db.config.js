module.exports = {
  HOST: "mysql_db", // Nombre del servicio en docker-compose.yml
  USER: "myuser",
  PASSWORD: "mypass",
  DB: "mi_nueva_api",
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};