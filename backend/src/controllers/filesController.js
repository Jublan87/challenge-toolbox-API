const {
  processAllFiles,
  processSingleFile
} = require('../services/filesService')
const { getFilesList } = require('../services/externalApiService')

async function getFilesData (req, res, next) {
  try {
    const { fileName } = req.query

    if (fileName) {
      const results = await processSingleFile(fileName)
      res.status(200).json(results)
    } else {
      const results = await processAllFiles()
      res.status(200).json(results)
    }
  } catch (error) {
    next(error)
  }
}

async function getFilesListEndpoint (req, res, next) {
  try {
    const files = await getFilesList()
    res.status(200).json({ files })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getFilesData,
  getFilesListEndpoint
}
