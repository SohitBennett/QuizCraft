const fs = require('fs').promises;
const pdfParse = require('pdf-parse');

class PDFService {
  async extractText(filePath) {
    try {
      // Read the PDF file
      const dataBuffer = await fs.readFile(filePath);
      
      // Parse PDF
      const data = await pdfParse(dataBuffer);
      
      // Clean up: delete the uploaded file after extraction
      await fs.unlink(filePath);
      
      return {
        text: data.text,
        pages: data.numpages,
        info: data.info
      };
    } catch (error) {
      // Attempt cleanup even on error
      try {
        await fs.unlink(filePath);
      } catch (unlinkError) {
        console.error('Failed to delete file:', unlinkError);
      }
      throw new Error(`PDF extraction failed: ${error.message}`);
    }
  }
}

module.exports = new PDFService();