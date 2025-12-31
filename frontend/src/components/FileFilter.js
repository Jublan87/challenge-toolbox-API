import React from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { useFileFilter } from '../hooks/useFileFilter';

function FileFilter() {
  const { filesList, selectedFile, handleFilterChange, handleClearFilter } =
    useFileFilter();

  return (
    <div className="mb-4">
      <InputGroup>
        <Form.Select
          value={selectedFile}
          onChange={(e) => handleFilterChange(e.target.value)}
          style={{ maxWidth: '300px' }}
        >
          <option value="">Todos los archivos</option>
          {filesList.map((file) => (
            <option key={file} value={file}>
              {file}
            </option>
          ))}
        </Form.Select>
        {selectedFile && (
          <Button variant="outline-secondary" onClick={handleClearFilter}>
            Limpiar
          </Button>
        )}
      </InputGroup>
    </div>
  );
}

export default FileFilter;
