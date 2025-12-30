const { getFilesList, getFileContent } = require('./externalApiService')
const { processCsvFile } = require('../utils/csvParser')

async function processAllFiles () {
  const files = await getFilesList()

  if (!files || files.length === 0) {
    return []
  }

  const results = []

  for (const filename of files) {
    try {
      const content = await getFileContent(filename)
      if (content) {
        const processedFile = processCsvFile(content, filename)
        if (processedFile.lines.length > 0) {
          results.push(processedFile)
        }
      }
    } catch (error) {
      console.error(`Error procesando archivo ${filename}:`, error.message)
    }
  }

  return results
}

async function processSingleFile (fileName) {
  try {
    const content = await getFileContent(fileName)
    if (!content) {
      return []
    }

    const processedFile = processCsvFile(content, fileName)
    if (processedFile.lines.length > 0) {
      return [processedFile]
    }
    return []
  } catch (error) {
    console.error(`Error procesando archivo ${fileName}:`, error.message)
    return []
  }
}

module.exports = {
  processAllFiles,
  processSingleFile
}
