# Usa una imagen base de Node.js
FROM node:20-slim

# Crea y establece el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copia los archivos de dependencias
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el código fuente de la aplicación
COPY . .

# El puerto que Node.js usa internamente
EXPOSE 8080

# Comando para correr la aplicación
CMD [ "node", "server.js" ]