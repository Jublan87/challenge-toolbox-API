# Frontend React - Node.js 16
FROM node:16-alpine

# Establecer directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar código fuente
COPY . .

# Exponer puerto (se configurará en Fase 2)
EXPOSE 3001

# Comando para iniciar la aplicación (se configurará en Fase 2)
CMD ["npm", "start"]

