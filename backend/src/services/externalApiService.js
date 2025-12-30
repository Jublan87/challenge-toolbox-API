const axios = require('axios')

const BASE_URL = 'https://echo-serv.tbxnet.com/v1/secret'
const API_KEY = 'Bearer aSuperSecretKey'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    authorization: API_KEY
  }
})

async function getFilesList () {
  try {
    const response = await api.get('/files')
    return response.data.files
  } catch (error) {
    console.error('Error obteniendo lista de archivos:', error.message)
    throw error
  }
}

async function getFileContent (filename) {
  try {
    const response = await api.get(`/file/${filename}`)
    return response.data
  } catch (error) {
    console.error(`Error obteniendo archivo ${filename}:`, error.message)
    return null
  }
}

module.exports = {
  getFilesList,
  getFileContent
}
