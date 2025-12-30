/* eslint-env mocha */
/* eslint-disable no-unused-expressions */
const chai = require('chai');
const expect = chai.expect;
const { processCsvFile, validateHex, validateNumber } = require('./csvParser');

describe('Tests del Parser CSV', () => {
  describe('validateHex', () => {
    it('debe retornar true para hex válido de 32 caracteres', () => {
      const validHex = '70ad29aacf0b690b0467fe2b2767f765';
      expect(validateHex(validHex)).to.be.true;
    });

    it('debe retornar false para hex con longitud incorrecta', () => {
      const shortHex = '70ad29aacf0b690b0467fe2b2767f76'; // 31 caracteres
      expect(validateHex(shortHex)).to.be.false;
    });

    it('debe retornar false para caracteres hex inválidos', () => {
      const invalidHex = '70ad29aacf0b690b0467fe2b2767f76g'; // Contiene 'g'
      expect(validateHex(invalidHex)).to.be.false;
    });
  });

  describe('validateNumber', () => {
    it('debe retornar true para números válidos', () => {
      expect(validateNumber('123')).to.be.true;
      expect(validateNumber('0')).to.be.true;
      expect(validateNumber('999999')).to.be.true;
    });

    it('debe retornar false para valores vacíos o inválidos', () => {
      expect(validateNumber('')).to.be.false;
      expect(validateNumber(null)).to.be.false;
      expect(validateNumber('abc')).to.be.false;
    });
  });

  describe('processCsvFile', () => {
    it('debe procesar líneas CSV válidas correctamente', () => {
      const csvContent = `file,text,number,hex
test1.csv,RgTya,64075909,70ad29aacf0b690b0467fe2b2767f765
test1.csv,AtjW,6,d33a8ca5d36d3106219f66f939774cf5`;

      const result = processCsvFile(csvContent, 'test1.csv');

      expect(result.file).to.equal('test1.csv');
      expect(result.lines).to.have.lengthOf(2);
      expect(result.lines[0]).to.deep.equal({
        text: 'RgTya',
        number: 64075909,
        hex: '70ad29aacf0b690b0467fe2b2767f765',
      });
    });

    it('debe saltar líneas inválidas', () => {
      const csvContent = `file,text,number,hex
test2.csv,UD,91
test2.csv,Valid,123,70ad29aacf0b690b0467fe2b2767f765
test2.csv,Missing,,70ad29aacf0b690b0467fe2b2767f765`;

      const result = processCsvFile(csvContent, 'test2.csv');

      expect(result.file).to.equal('test2.csv');
      expect(result.lines).to.have.lengthOf(1); // Solo la línea válida
      expect(result.lines[0].text).to.equal('Valid');
    });

    it('debe manejar archivos vacíos', () => {
      const csvContent = 'file,text,number,hex';
      const result = processCsvFile(csvContent, 'test3.csv');

      expect(result.file).to.equal('test3.csv');
      expect(result.lines).to.be.empty;
    });
  });
});
