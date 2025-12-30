function parseCsvLine (line) {
  // Parser CSV simple - divide por comas
  return line.split(',')
}

function validateHex (hex) {
  // Verificar si el hex tiene exactamente 32 caracteres y es hexadecimal válido
  if (!hex || hex.length !== 32) {
    return false
  }
  return /^[0-9a-fA-F]{32}$/.test(hex)
}

function validateNumber (value) {
  // Verificar si el valor es un número válido
  if (!value || value === '') {
    return false
  }
  const num = Number(value)
  return !isNaN(num) && isFinite(num)
}

function processCsvFile (content, filename) {
  if (!content) {
    return { file: filename, lines: [] }
  }

  const lines = content.split('\n')
  const validLines = []

  // Saltar el header (primera línea)
  for (let i = 1; i < lines.length; i++) {
    const lineNumber = i + 1 // Número de línea (empezando desde 1, header es línea 1)
    const line = lines[i].trim()

    // Saltar líneas vacías
    if (!line) {
      continue
    }

    const columns = parseCsvLine(line)

    // Validar: debe tener exactamente 4 columnas
    if (columns.length !== 4) {
      console.info(
        `[ERROR] Archivo: ${filename}, Línea ${lineNumber}: Cantidad incorrecta de columnas (esperado: 4, encontrado: ${columns.length})`
      )
      continue
    }

    const [, text, number, hex] = columns

    // Validar campos number y hex
    if (!validateNumber(number)) {
      console.info(
        `[ERROR] Archivo: ${filename}, Línea ${lineNumber}: Campo 'number' inválido (valor: "${number}")`
      )
      continue
    }

    if (!validateHex(hex)) {
      console.info(
        `[ERROR] Archivo: ${filename}, Línea ${lineNumber}: Campo 'hex' inválido (valor: "${hex}", longitud: ${
          hex ? hex.length : 0
        })`
      )
      continue
    }

    validLines.push({
      text,
      number: parseInt(number),
      hex
    })
  }

  return {
    file: filename,
    lines: validLines
  }
}

module.exports = {
  processCsvFile,
  validateHex,
  validateNumber
}
