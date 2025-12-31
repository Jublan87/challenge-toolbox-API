import React from 'react';
import { Table } from 'react-bootstrap';

function FileTable({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center mt-4">
        <p>No hay datos para mostrar</p>
      </div>
    );
  }

  const rows = [];
  data.forEach((file) => {
    if (file.lines && file.lines.length > 0) {
      file.lines.forEach((line, index) => {
        rows.push({
          fileName: file.file,
          text: line.text,
          number: line.number,
          hex: line.hex,
        });
      });
    }
  });

  return (
    <Table striped bordered hover responsive className="mt-4">
      <thead>
        <tr>
          <th>File Name</th>
          <th>Text</th>
          <th>Number</th>
          <th>Hex</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={`${row.fileName}-${index}`}>
            <td>{row.fileName}</td>
            <td>{row.text}</td>
            <td>{row.number}</td>
            <td>{row.hex}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default FileTable;
