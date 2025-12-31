const API_BASE_URL = 'http://localhost:3000';

export const getFilesData = async (fileName = null) => {
  try {
    const url = fileName
      ? `${API_BASE_URL}/files/data?fileName=${encodeURIComponent(fileName)}`
      : `${API_BASE_URL}/files/data`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching files data:', error);
    throw error;
  }
};

export const getFilesList = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/files/list`);

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data.files || [];
  } catch (error) {
    console.error('Error fetching files list:', error);
    throw error;
  }
};
