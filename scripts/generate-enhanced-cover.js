const { PDFDocument, rgb, StandardFonts, degrees } = require('pdf-lib');
const fontkit = require('@pdf-lib/fontkit');
const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const path = require('path');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// Function to fetch an image from a URL
async function fetchImageAsBuffer(url) {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}

// Function to create a geometric pattern canvas
async function createGeometricPattern(width, height, primaryColor, secondaryColor) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Fill background
  ctx.fillStyle = primaryColor;
  ctx.fillRect(0, 0, width, height);
  
  // Create diagonal lines pattern
  ctx.strokeStyle = secondaryColor;
  ctx.lineWidth = 1;
  
  // Draw diagonal lines
  const lineSpacing = 40;
  for (let i = -height; i < width + height; i += lineSpacing) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + height, height);
    ctx.stroke();
  }
  
  // Draw architectural grid pattern in bottom section
  ctx.strokeStyle = secondaryColor;
  ctx.lineWidth = 0.5;
  
  // Horizontal lines
  for (let y = height - 300; y < height; y += 20) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  
  // Vertical lines
  for (let x = 0; x < width; x += 20) {
    ctx.beginPath();
    ctx.moveTo(x, height - 300);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  
  // Add some circles for visual interest
  ctx.fillStyle = secondaryColor;
  for (let i = 0; i < 10; i++) {
    const x = Math.random() * width;
    const y = Math.random() * (height - 300);
    const radius = 5 + Math.random() * 15;
    ctx.globalAlpha = 0.1 + Math.random() * 0.2;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  ctx.globalAlpha = 1;
  
  return canvas;
}

// Function to create a placeholder image for a staircase
async function createStaircaseImage(width, height) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Fill background
  ctx.fillStyle = '#f8f9fa';
  ctx.fillRect(0, 0, width, height);
  
  // Draw a modern staircase
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 3;
  
  // Draw steps
  const steps = 10;
  const stepWidth = width * 0.7;
  const stepHeight = height / (steps * 1.5);
  const startX = width * 0.15;
  
  for (let i = 0; i < steps; i++) {
    // Horizontal part of step
    ctx.beginPath();
    ctx.moveTo(startX, height - (i * stepHeight) - stepHeight);
    ctx.lineTo(startX + stepWidth, height - (i * stepHeight) - stepHeight);
    ctx.stroke();
    
    // Vertical part of step (if not the last step)
    if (i < steps - 1) {
      ctx.beginPath();
      ctx.moveTo(startX + stepWidth, height - (i * stepHeight) - stepHeight);
      ctx.lineTo(startX + stepWidth, height - (i * stepHeight) - stepHeight * 2);
      ctx.stroke();
    }
  }
  
  // Draw handrail
  ctx.beginPath();
  ctx.moveTo(startX + stepWidth * 0.8, height);
  ctx.lineTo(startX + stepWidth * 0.8, height - (steps * stepHeight));
  ctx.stroke();
  
  // Add some shading
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  for (let i = 0; i < steps; i++) {
    if (i % 2 === 0) {
      ctx.fillRect(
        startX, 
        height - (i * stepHeight) - stepHeight, 
        stepWidth, 
        stepHeight
      );
    }
  }
  
  return canvas;
}

// Function to create a logo placeholder
async function createLogoPlaceholder(width, height) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Fill background with transparency
  ctx.clearRect(0, 0, width, height);
  
  // Draw logo text
  ctx.fillStyle = '#0ea5e9'; // sky-500
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MIAMI', width / 2, height / 2 - 20);
  
  ctx.fillStyle = '#0c4a6e'; // sky-900
  ctx.font = 'bold 40px Arial';
  ctx.fillText('STAIRS', width / 2, height / 2 + 30);
  
  // Draw a simple stair icon
  ctx.strokeStyle = '#0ea5e9';
  ctx.lineWidth = 5;
  
  // Draw three steps
  const stepSize = 20;
  const startX = width / 2 - 60;
  const startY = height / 2 + 60;
  
  for (let i = 0; i < 3; i++) {
    // Horizontal line
    ctx.beginPath();
    ctx.moveTo(startX + (i * stepSize), startY - (i * stepSize));
    ctx.lineTo(startX + (i * stepSize) + stepSize, startY - (i * stepSize));
    ctx.stroke();
    
    // Vertical line (if not the last step)
    if (i < 2) {
      ctx.beginPath();
      ctx.moveTo(startX + (i * stepSize) + stepSize, startY - (i * stepSize));
      ctx.lineTo(startX + (i * stepSize) + stepSize, startY - (i * stepSize) - stepSize);
      ctx.stroke();
    }
  }
  
  return canvas;
}

// Function to create the enhanced cover page
async function createEnhancedCover() {
  try {
    // Create a new PDF document
    const pdfDoc = await PDFDocument.create();
    
    // Register fontkit
    pdfDoc.registerFontkit(fontkit);
    
    // Add standard fonts
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const timesRomanBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
    
    // Create placeholder images using canvas
    const logoCanvas = await createLogoPlaceholder(400, 200);
    const coverImageCanvas = await createStaircaseImage(800, 600);
    const stairsImageCanvas = await createStaircaseImage(600, 400);
    
    // Convert canvas to buffer
    const logoBuffer = logoCanvas.toBuffer('image/png');
    const coverImageBuffer = coverImageCanvas.toBuffer('image/png');
    const stairsImageBuffer = stairsImageCanvas.toBuffer('image/png');
    
    // Embed images
    const logoImage = await pdfDoc.embedPng(logoBuffer);
    const coverImage = await pdfDoc.embedPng(coverImageBuffer);
    const stairsImage = await pdfDoc.embedPng(stairsImageBuffer);
    
    // Create cover page
    const coverPage = pdfDoc.addPage([595.28, 841.89]); // A4 size
    const { width, height } = coverPage.getSize();
    
    // Create geometric pattern background
    const primaryColor = '#0ea5e9'; // sky-500
    const secondaryColor = 'rgba(255, 255, 255, 0.2)';
    const patternCanvas = await createGeometricPattern(width, height, primaryColor, secondaryColor);
    const patternBuffer = patternCanvas.toBuffer('image/png');
    const patternImage = await pdfDoc.embedPng(patternBuffer);
    
    // Draw pattern background
    coverPage.drawImage(patternImage, {
      x: 0,
      y: 0,
      width: width,
      height: height,
    });
    
    // Draw a gradient overlay (simulated with rectangles of decreasing opacity)
    const gradientSteps = 10;
    for (let i = 0; i < gradientSteps; i++) {
      const opacity = 0.05 + (i / gradientSteps) * 0.2;
      coverPage.drawRectangle({
        x: 0,
        y: i * (height / gradientSteps),
        width: width,
        height: height / gradientSteps,
        color: rgb(0.02, 0.1, 0.2),
        opacity: opacity,
      });
    }
    
    // Draw stairs image as a design element in the bottom section
    const stairsWidth = width * 0.5;
    const stairsHeight = stairsWidth * (stairsImage.height / stairsImage.width);
    coverPage.drawImage(stairsImage, {
      x: width - stairsWidth,
      y: 0,
      width: stairsWidth,
      height: stairsHeight,
      opacity: 0.15,
    });
    
    // Draw main cover image with frame
    const imageWidth = width * 0.75;
    const imageHeight = imageWidth * (coverImage.height / coverImage.width);
    
    // Draw image frame/border
    coverPage.drawRectangle({
      x: (width - imageWidth) / 2 - 5,
      y: height - 320 - 5,
      width: imageWidth + 10,
      height: imageHeight + 10,
      color: rgb(1, 1, 1),
      opacity: 0.8,
    });
    
    // Draw cover image
    coverPage.drawImage(coverImage, {
      x: (width - imageWidth) / 2,
      y: height - 320,
      width: imageWidth,
      height: imageHeight,
    });
    
    // Add decorative elements
    // Top accent bar
    coverPage.drawRectangle({
      x: 0,
      y: height - 50,
      width: width,
      height: 30,
      color: rgb(0.05, 0.65, 0.91), // sky-500
      opacity: 0.9,
    });
    
    // Bottom accent bar
    coverPage.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: 30,
      color: rgb(0.05, 0.65, 0.91), // sky-500
      opacity: 0.9,
    });
    
    // Add diagonal accent
    coverPage.drawRectangle({
      x: -100,
      y: height - 500,
      width: width + 200,
      height: 100,
      rotate: degrees(-15),
      color: rgb(1, 1, 1),
      opacity: 0.1,
    });
    
    // Add logo with shadow effect
    const logoWidth = 220;
    const logoHeight = logoWidth * (logoImage.height / logoImage.width);
    
    // Logo shadow
    coverPage.drawImage(logoImage, {
      x: (width - logoWidth) / 2 + 3,
      y: height - 220 - 3,
      width: logoWidth,
      height: logoHeight,
      opacity: 0.3,
      color: rgb(0, 0, 0),
    });
    
    // Actual logo
    coverPage.drawImage(logoImage, {
      x: (width - logoWidth) / 2,
      y: height - 220,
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
      color: rgb(1, 1, 1),
    });
    
    // Add year with stylish design
    coverPage.drawRectangle({
      x: width / 2 - 40,
      y: height - 430,
      width: 80,
      height: 30,
      color: rgb(0.05, 0.65, 0.91), // sky-500
      opacity: 0.9,
      borderColor: rgb(1, 1, 1),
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
      color: rgb(1, 1, 1),
    });
    
    // Add horizontal line
    coverPage.drawLine({
      start: { x: width / 2 - 120, y: height - 500 },
      end: { x: width / 2 + 120, y: height - 500 },
      thickness: 2,
      color: rgb(1, 1, 1),
      opacity: 0.8,
    });
    
    // Add tagline with elegant styling
    coverPage.drawText('ELEVATING SPACES WITH INNOVATIVE DESIGN', {
      x: width / 2 - 180,
      y: height - 530,
      size: 12,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
    
    coverPage.drawText('AND EXCEPTIONAL CRAFTSMANSHIP', {
      x: width / 2 - 140,
      y: height - 550,
      size: 12,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
    
    // Add contact information at the bottom
    coverPage.drawText('www.miamistairs.com', {
      x: width / 2 - 70,
      y: 120,
      size: 14,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
    
    coverPage.drawText('info@miamistairs.com | (305) 555-1234', {
      x: width / 2 - 120,
      y: 90,
      size: 12,
      font: helveticaBold,
      color: rgb(1, 1, 1),
      opacity: 0.8,
    });
    
    // Add decorative corner elements
    // Top left corner
    coverPage.drawRectangle({
      x: 20,
      y: height - 70,
      width: 50,
      height: 50,
      color: rgb(1, 1, 1),
      opacity: 0.2,
    });
    
    // Bottom right corner
    coverPage.drawRectangle({
      x: width - 70,
      y: 20,
      width: 50,
      height: 50,
      color: rgb(1, 1, 1),
      opacity: 0.2,
    });
    
    // Save the PDF
    const pdfBytes = await pdfDoc.save();
    
    // Ensure the directory exists
    const dir = './output';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Write the PDF to a file
    const outputPath = path.resolve(dir, 'miami-stairs-enhanced-cover.pdf');
    fs.writeFileSync(outputPath, pdfBytes);
    
    console.log(`Enhanced artistic cover page created successfully at ${outputPath}`);
    return true;
  } catch (error) {
    console.error('Error creating enhanced cover page:', error);
    return false;
  }
}

// Run the function
createEnhancedCover(); 