const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

// Function to combine PDF pages
async function combinePDFs() {
  try {
    // Create a new PDF document
    const mergedPdf = await PDFDocument.create();
    
    // Define the PDF files to merge in order
    const pdfFiles = [
      'miami-stairs-svg-cover.pdf',
      'miami-stairs-intro.pdf',
      'miami-stairs-product-showcase.pdf'
    ];
    
    // Process each PDF file
    for (const filename of pdfFiles) {
      const filePath = path.resolve('./output', filename);
      
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        console.warn(`Warning: File ${filePath} does not exist. Skipping.`);
        continue;
      }
      
      // Read the PDF file
      const pdfBytes = fs.readFileSync(filePath);
      
      // Load the PDF document
      const pdfDoc = await PDFDocument.load(pdfBytes);
      
      // Get all pages from the document
      const pages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
      
      // Add each page to the merged PDF
      for (const page of pages) {
        mergedPdf.addPage(page);
      }
      
      console.log(`Added ${filename} to the catalog.`);
    }
    
    // Save the merged PDF
    const mergedPdfBytes = await mergedPdf.save();
    
    // Ensure the directory exists
    const dir = './output';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Write the merged PDF to a file
    const outputPath = path.resolve(dir, 'miami-stairs-catalog.pdf');
    fs.writeFileSync(outputPath, mergedPdfBytes);
    
    console.log(`Complete catalog created successfully at ${outputPath}`);
    return true;
  } catch (error) {
    console.error('Error combining PDFs:', error);
    return false;
  }
}

// Run the function
combinePDFs(); 