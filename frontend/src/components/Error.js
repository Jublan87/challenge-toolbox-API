import React from 'react';
import { Alert } from 'react-bootstrap';

function Error({ message }) {
  return (
    <Alert variant="danger" className="mt-3">
      <Alert.Heading>Error al cargar los datos</Alert.Heading>
      <p>{message || 'Ocurrió un error al intentar cargar los archivos.'}</p>
    </Alert>
  );
}

export default Error;
