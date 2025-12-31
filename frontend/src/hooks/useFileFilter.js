import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilterFileName } from '../store/actions/filesActions';
import { getFilesList } from '../services/apiService';

export const useFileFilter = () => {
  const dispatch = useDispatch();
  const { filterFileName } = useSelector((state) => state.files);
  const [filesList, setFilesList] = useState([]);
  const [selectedFile, setSelectedFile] = useState(filterFileName || '');

  useEffect(() => {
    const loadFilesList = async () => {
      try {
        const files = await getFilesList();
        setFilesList(files);
      } catch (error) {
        console.error('Error loading files list:', error);
      }
    };

    loadFilesList();
  }, []);

  const handleFilterChange = (fileName) => {
    setSelectedFile(fileName);
    dispatch(setFilterFileName(fileName || null));
  };

  const handleClearFilter = () => {
    setSelectedFile('');
    dispatch(setFilterFileName(null));
  };

  return {
    filesList,
    selectedFile,
    handleFilterChange,
    handleClearFilter,
  };
};
