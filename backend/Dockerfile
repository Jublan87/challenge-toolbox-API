# Backend API - Node.js 14
FROM node:14-alpine

# Establecer directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias (incluyendo devDependencies para nodemon en desarrollo)
RUN npm ci

# Copiar código fuente
COPY . .

# Exponer puerto
EXPOSE 3000

# Comando para iniciar la aplicación
# Por defecto usa npm start (node), docker-compose puede sobrescribir para desarrollo
CMD ["npm", "start"]

