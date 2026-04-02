const { PDFDocument, rgb, StandardFonts, degrees } = require('pdf-lib');
const fs = require('fs');
const path = require('path');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// Function to fetch an image from a URL
async function fetchImageAsBuffer(url) {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}

// Function to create the cover page
async function createCoverPage() {
  try {
    // Create a new PDF document
    const pdfDoc = await PDFDocument.create();
    
    // Add fonts
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const timesRomanBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
    
    // Fetch logo and cover images
    const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png";
    const coverImageUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Modern%20ARC.jpg-vT8fgUtz9YNm8TH7Fg5tOM2MqkCLwx.jpeg";
    const accentImageUrl = "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?q=80&w=1000";
    
    // Fetch images
    const logoBuffer = await fetchImageAsBuffer(logoUrl);
    const coverImageBuffer = await fetchImageAsBuffer(coverImageUrl);
    const accentImageBuffer = await fetchImageAsBuffer(accentImageUrl);
    
    // Embed images
    const logoImage = await pdfDoc.embedPng(logoBuffer);
    const coverImage = await pdfDoc.embedJpg(coverImageBuffer);
    const accentImage = await pdfDoc.embedJpg(accentImageBuffer);
    
    // Create cover page
    const coverPage = pdfDoc.addPage([595.28, 841.89]); // A4 size
    const { width, height } = coverPage.getSize();
    
    // Draw background color
    coverPage.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: height,
      color: rgb(0.95, 0.95, 0.95), // Light gray background
    });
    
    // Draw accent diagonal stripe
    coverPage.drawRectangle({
      x: -100,
      y: 0,
      width: width + 200,
      height: 300,
      rotate: degrees(-15),
      color: rgb(0.05, 0.65, 0.91), // Sky blue color
      opacity: 0.9,
    });
    
    // Draw accent image at the bottom
    const accentWidth = width;
    const accentHeight = accentWidth * (accentImage.height / accentImage.width);
    coverPage.drawImage(accentImage, {
      x: 0,
      y: 0,
      width: accentWidth,
      height: accentHeight * 0.6,
      opacity: 0.2,
    });
    
    // Draw main cover image with mask
    const imageWidth = width * 0.8;
    const imageHeight = imageWidth * (coverImage.height / coverImage.width);
    
    // Draw image frame/border
    coverPage.drawRectangle({
      x: (width - imageWidth) / 2 - 5,
      y: height - 350 - 5,
      width: imageWidth + 10,
      height: imageHeight + 10,
      color: rgb(0.05, 0.65, 0.91), // Sky blue color
      borderColor: rgb(1, 1, 1),
      borderWidth: 1,
      opacity: 0.7,
    });
    
    // Draw cover image
    coverPage.drawImage(coverImage, {
      x: (width - imageWidth) / 2,
      y: height - 350,
      width: imageWidth,
      height: imageHeight,
    });
    
    // Add decorative elements
    // Top right corner accent
    coverPage.drawRectangle({
      x: width - 100,
      y: height - 100,
      width: 80,
      height: 80,
      color: rgb(0.05, 0.65, 0.91), // Sky blue color
      opacity: 0.5,
    });
    
    // Bottom left corner accent
    coverPage.drawRectangle({
      x: 20,
      y: 20,
      width: 80,
      height: 80,
      color: rgb(0.05, 0.65, 0.91), // Sky blue color
      opacity: 0.5,
    });
    
    // Add logo with shadow effect
    const logoWidth = 250;
    const logoHeight = logoWidth * (logoImage.height / logoImage.width);
    
    // Logo shadow
    coverPage.drawImage(logoImage, {
      x: (width - logoWidth) / 2 + 3,
      y: height - 250 - 3,
      width: logoWidth,
      height: logoHeight,
      opacity: 0.3,
      color: rgb(0, 0, 0),
    });
    
    // Actual logo
    coverPage.drawImage(logoImage, {
      x: (width - logoWidth) / 2,
      y: height - 250,
      width: logoWidth,
      height: logoHeight,
    });
    
    // Add title with shadow effect
    // Title shadow
    coverPage.drawText('PRODUCT CATALOG', {
      x: width / 2 - 178,
      y: height - 380 - 2,
      size: 36,
      font: helveticaBold,
      color: rgb(0, 0, 0),
      opacity: 0.3,
    });
    
    // Actual title
    coverPage.drawText('PRODUCT CATALOG', {
      x: width / 2 - 180,
      y: height - 380,
      size: 36,
      font: helveticaBold,
      color: rgb(0.05, 0.65, 0.91), // Sky blue color
    });
    
    // Add year with stylish design
    coverPage.drawRectangle({
      x: width / 2 - 40,
      y: height - 430,
      width: 80,
      height: 30,
      color: rgb(0.1, 0.1, 0.1),
      opacity: 0.8,
      borderColor: rgb(0.05, 0.65, 0.91),
      borderWidth: 1,
    });
    
    coverPage.drawText('2023', {
      x: width / 2 - 25,
      y: height - 425,
      size: 20,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
    
    // Add subtitle with elegant styling
    coverPage.drawText('MODERN LUXURY STAIRCASES', {
      x: width / 2 - 150,
      y: height - 480,
      size: 20,
      font: timesRomanBold,
      color: rgb(0.1, 0.1, 0.1),
    });
    
    // Add horizontal line
    coverPage.drawLine({
      start: { x: width / 2 - 100, y: height - 500 },
      end: { x: width / 2 + 100, y: height - 500 },
      thickness: 2,
      color: rgb(0.05, 0.65, 0.91), // Sky blue color
      opacity: 0.8,
    });
    
    // Add tagline with elegant styling
    coverPage.drawText('ELEVATING SPACES WITH INNOVATIVE DESIGN', {
      x: width / 2 - 180,
      y: height - 530,
      size: 12,
      font: helveticaFont,
      color: rgb(0.3, 0.3, 0.3),
    });
    
    coverPage.drawText('AND EXCEPTIONAL CRAFTSMANSHIP', {
      x: width / 2 - 140,
      y: height - 550,
      size: 12,
      font: helveticaFont,
      color: rgb(0.3, 0.3, 0.3),
    });
    
    // Add contact information at the bottom
    coverPage.drawText('www.miamistairs.com', {
      x: width / 2 - 70,
      y: 120,
      size: 14,
      font: helveticaBold,
      color: rgb(0.05, 0.65, 0.91), // Sky blue color
    });
    
    coverPage.drawText('info@miamistairs.com | (305) 555-1234', {
      x: width / 2 - 120,
      y: 90,
      size: 12,
      font: helveticaFont,
      color: rgb(0.3, 0.3, 0.3),
    });
    
    // Add decorative bottom border
    coverPage.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: 20,
      color: rgb(0.05, 0.65, 0.91), // Sky blue color
    });
    
    // Save the PDF
    const pdfBytes = await pdfDoc.save();
    
    // Ensure the directory exists
    const dir = './output';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Write the PDF to a file
    const outputPath = path.resolve(dir, 'miami-stairs-cover.pdf');
    fs.writeFileSync(outputPath, pdfBytes);
    
    console.log(`Enhanced cover page created successfully at ${outputPath}`);
    return true;
  } catch (error) {
    console.error('Error creating cover page:', error);
    return false;
  }
}

// Run the function
createCoverPage(); 