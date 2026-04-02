const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function convertSVGtoPDF() {
  try {
    // Check if SVG file exists
    const svgPath = path.resolve('./output', 'miami-stairs-svg-cover.svg');
    if (!fs.existsSync(svgPath)) {
      console.error('SVG file not found. Please run generate-svg-cover.js first.');
      return false;
    }
    
    // Read SVG content
    const svgContent = fs.readFileSync(svgPath, 'utf8');
    
    // Create a temporary HTML file
    const htmlPath = path.resolve('./output', 'temp-svg-viewer.html');
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>SVG Viewer</title>
  <style>
    body, html {
      margin: 0;
      padding: 0;
      width: 210mm;
      height: 297mm;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  </style>
</head>
<body>
  ${svgContent}
</body>
</html>`;
    
    fs.writeFileSync(htmlPath, htmlContent);
    
    // Launch browser
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    // Set viewport to A4 size
    await page.setViewport({
      width: 794, // A4 width at 96 DPI
      height: 1123, // A4 height at 96 DPI
    });
    
    // Load HTML file
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
    
    // Generate PDF
    const pdfPath = path.resolve('./output', 'miami-stairs-svg-cover.pdf');
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0',
        right: '0',
        bottom: '0',
        left: '0'
      }
    });
    
    // Close browser
    await browser.close();
    
    // Remove temporary HTML file
    fs.unlinkSync(htmlPath);
    
    console.log(`PDF created successfully at ${pdfPath}`);
    return true;
  } catch (error) {
    console.error('Error converting SVG to PDF:', error);
    return false;
  }
}

// Run the function
convertSVGtoPDF(); 