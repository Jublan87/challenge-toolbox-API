import React from 'react';
import { Container } from 'react-bootstrap';
import { useFiles } from './hooks/useFiles';
import FileTable from './components/FileTable';
import Loading from './components/Loading';
import Error from './components/Error';
import FileFilter from './components/FileFilter';
import './App.css';

function App() {
  const { data: filesData, loading, error } = useFiles();

  return (
    <div className="App">
      <header className="app-header">
        <h1>Challenge Toolbox</h1>
      </header>

      <Container fluid className="main-content">
        <FileFilter />
        {loading && <Loading />}
        {error && <Error message={error} />}
        {!loading && !error && <FileTable data={filesData} />}
      </Container>
    </div>
  );
}

export default App;
