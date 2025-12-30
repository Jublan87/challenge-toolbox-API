const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Configuración de CORS para permitir acceso desde el frontend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept'
  );
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

// Rutas
const {
  getFilesData,
  getFilesListEndpoint,
} = require('./src/controllers/filesController');
const errorHandler = require('./src/middlewares/errorHandler');

app.get('/', (req, res) => {
  res.json({ message: 'API funcionando' });
});

app.get('/files/data', getFilesData);
app.get('/files/list', getFilesListEndpoint);

// Middleware de manejo de errores
app.use(errorHandler);

// Iniciar servidor solo si se ejecuta directamente (no cuando se importa)
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Servidor corriendo en puerto ${port}`);
  });
}

module.exports = app;
