function errorHandler (error, req, res, next) {
  console.error('Error:', error)

  // Error de autenticación (401)
  if (error.response && error.response.status === 401) {
    return res.status(401).json({ error: 'No autorizado' })
  }

  // Errores del cliente (400-499)
  if (
    error.response &&
    error.response.status >= 400 &&
    error.response.status < 500
  ) {
    return res.status(400).json({ error: 'Error en la solicitud' })
  }

  // Error interno del servidor (500)
  res.status(500).json({ error: 'Error interno del servidor' })
}

module.exports = errorHandler
