const express = require("express");
const cors = require("cors");
const db = require("./app/models");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081" // Puedes cambiar esto según tu frontend
};

app.use(cors(corsOptions));
app.use(express.json()); // Analiza las solicitudes con contenido JSON
app.use(express.urlencoded({ extended: true })); // Analiza las solicitudes con x-www-form-urlencoded

// ----------------------------------------------------
// LÓGICA DE CONEXIÓN Y REINTENTO (Corrección del ECONNREFUSED)
// ----------------------------------------------------

// Función para intentar la conexión con reintentos
const connectWithRetry = (retries = 5) => {
  db.sequelize.sync({ force: true })
    .then(() => {
      console.log("¡La tabla 'tutorials' ha sido borrada y recreada con éxito!");
    })
    .catch((err) => {
      // Si falla, reintenta después de un tiempo
      console.log(`Fallo al sincronizar la base de datos (Intento ${6 - retries}): ${err.message}`);
      if (retries > 0) {
        // Espera 5 segundos antes de reintentar
        setTimeout(() => connectWithRetry(retries - 1), 5000); 
      } else {
        console.error("☠️ Error fatal: Fallo la conexión después de múltiples reintentos.");
        process.exit(1); // Sale si falla
      }
    });
};

// Iniciar el proceso de conexión con reintentos
connectWithRetry();

// ----------------------------------------------------

// Ruta simple de bienvenida
app.get("/", (req, res) => {
  res.json({ message: "¡Bienvenido a la API REST de Sequelize/MySQL!" });
});

// Incluye las rutas de los tutoriales
require("./app/routes/tutorial.routes")(app);

// Configura el puerto de escucha
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}.`);
});