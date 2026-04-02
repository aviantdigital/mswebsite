const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// Function to fetch an image from a URL
async function fetchImageAsBuffer(url) {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}

// Product data
const products = [
  {
    name: "Modern Glass Staircase",
    description: "Sleek glass panels with stainless steel handrails create a contemporary look that allows light to flow freely throughout your space.",
    features: ["Tempered glass panels", "Stainless steel hardware", "Customizable railing options", "Minimalist design"],
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/modern-glass-staircase-example-Rl9Iy9Yd0Iy9Yd0Iy9Yd.jpg"
  },
  {
    name: "Floating Wooden Staircase",
    description: "Cantilevered wooden steps create the illusion of floating in space, combining natural warmth with architectural innovation.",
    features: ["Solid hardwood treads", "Hidden structural supports", "Customizable wood finishes", "Architectural statement piece"],
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/floating-wooden-staircase-example-Rl9Iy9Yd0Iy9Yd0Iy9Yd.jpg"
  },
  {
    name: "Spiral Metal Staircase",
    description: "Space-saving spiral design with metal construction, offering both functionality and sculptural beauty for compact areas.",
    features: ["Space-efficient design", "Powder-coated metal finish", "Customizable diameter", "Indoor or outdoor options"],
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/spiral-metal-staircase-example-Rl9Iy9Yd0Iy9Yd0Iy9Yd.jpg"
  }
];

// Function to create the product showcase page
async function createProductShowcase() {
  try {
    // Create a new PDF document
    const pdfDoc = await PDFDocument.create();
    
    // Add fonts
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const helveticaOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);
    
    // Fetch logo
    const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png";
    const logoBuffer = await fetchImageAsBuffer(logoUrl);
    const logoImage = await pdfDoc.embedPng(logoBuffer);
    
    // Create showcase page
    let showcasePage = pdfDoc.addPage([595.28, 841.89]); // A4 size
    const { width, height } = showcasePage.getSize();
    
    // Add header with logo
    showcasePage.drawImage(logoImage, {
      x: 40,
      y: height - 60,
      width: 120,
      height: 120 * (logoImage.height / logoImage.width),
    });
    
    // Add header text
    showcasePage.drawText('Product Catalog 2023', {
      x: width - 150,
      y: height - 40,
      size: 10,
      font: helveticaFont,
      color: rgb(0.4, 0.4, 0.4),
    });
    
    // Add header line
    showcasePage.drawLine({
      start: { x: 40, y: height - 70 },
      end: { x: width - 40, y: height - 70 },
      thickness: 1,
      color: rgb(0.9, 0.9, 0.9),
    });
    
    // Add page title
    showcasePage.drawText('Featured Staircase Designs', {
      x: 40,
      y: height - 120,
      size: 24,
      font: helveticaBold,
      color: rgb(0.1, 0.1, 0.1),
    });
    
    // Add section title underline
    showcasePage.drawRectangle({
      x: 40,
      y: height - 130,
      width: 60,
      height: 3,
      color: rgb(0.05, 0.65, 0.91), // sky-500 color
    });
    
    // Add section subtitle
    showcasePage.drawText('Elevate Your Space with Our Premium Designs', {
      x: 40,
      y: height - 150,
      size: 16,
      font: helveticaBold,
      color: rgb(0.05, 0.65, 0.91), // sky-500 color
    });
    
    // Add product showcases
    let yPos = height - 180;
    
    // Fetch product images
    const productImages = [];
    for (const product of products) {
      try {
        const imageBuffer = await fetchImageAsBuffer(product.imageUrl);
        const image = await pdfDoc.embedJpg(imageBuffer);
        productImages.push(image);
      } catch (error) {
        console.error(`Error fetching image for ${product.name}:`, error);
        // Use a placeholder or skip
        productImages.push(null);
      }
    }
    
    // Draw products
    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      const productImage = productImages[i];
      
      // Check if we need to add a new page
      if (yPos < 300) {
        // Add footer to current page
        showcasePage.drawLine({
          start: { x: 40, y: 40 },
          end: { x: width - 40, y: 40 },
          thickness: 1,
          color: rgb(0.9, 0.9, 0.9),
        });
        
        showcasePage.drawText('Miami Stairs © 2023 | All Rights Reserved', {
          x: 40,
          y: 25,
          size: 8,
          font: helveticaFont,
          color: rgb(0.6, 0.6, 0.6),
        });
        
        showcasePage.drawText('2', {
          x: width - 50,
          y: 25,
          size: 9,
          font: helveticaFont,
          color: rgb(0.6, 0.6, 0.6),
        });
        
        // Create a new page
        const newPage = pdfDoc.addPage([595.28, 841.89]);
        showcasePage = newPage;
        
        // Add header with logo
        showcasePage.drawImage(logoImage, {
          x: 40,
          y: height - 60,
          width: 120,
          height: 120 * (logoImage.height / logoImage.width),
        });
        
        // Add header text
        showcasePage.drawText('Product Catalog 2023', {
          x: width - 150,
          y: height - 40,
          size: 10,
          font: helveticaFont,
          color: rgb(0.4, 0.4, 0.4),
        });
        
        // Add header line
        showcasePage.drawLine({
          start: { x: 40, y: height - 70 },
          end: { x: width - 40, y: height - 70 },
          thickness: 1,
          color: rgb(0.9, 0.9, 0.9),
        });
        
        // Reset y position
        yPos = height - 120;
      }
      
      // Draw product name
      showcasePage.drawText(product.name, {
        x: 40,
        y: yPos,
        size: 18,
        font: helveticaBold,
        color: rgb(0.1, 0.1, 0.1),
      });
      
      yPos -= 30;
      
      // Draw product image if available
      if (productImage) {
        const imgWidth = 250;
        const imgHeight = imgWidth * (productImage.height / productImage.width);
        
        showcasePage.drawImage(productImage, {
          x: 40,
          y: yPos - imgHeight,
          width: imgWidth,
          height: imgHeight,
        });
        
        // Draw description next to image
        const descYPos = yPos - 20;
        
        // Word wrap the description
        const words = product.description.split(' ');
        let line = '';
        const lineHeight = 14;
        const maxWidth = width - 310; // 40px left margin + 250px image width + 20px spacing
        
        let descCurrentY = descYPos;
        
        for (const word of words) {
          const testLine = line + word + ' ';
          const testWidth = helveticaFont.widthOfTextAtSize(testLine, 11);
          
          if (testWidth > maxWidth) {
            showcasePage.drawText(line, {
              x: 310,
              y: descCurrentY,
              size: 11,
              font: helveticaFont,
              color: rgb(0.4, 0.4, 0.4),
            });
            line = word + ' ';
            descCurrentY -= lineHeight;
          } else {
            line = testLine;
          }
        }
        
        if (line) {
          showcasePage.drawText(line, {
            x: 310,
            y: descCurrentY,
            size: 11,
            font: helveticaFont,
            color: rgb(0.4, 0.4, 0.4),
          });
        }
        
        // Draw features title
        descCurrentY -= lineHeight * 2;
        showcasePage.drawText('Key Features:', {
          x: 310,
          y: descCurrentY,
          size: 12,
          font: helveticaBold,
          color: rgb(0.1, 0.1, 0.1),
        });
        
        // Draw features
        descCurrentY -= lineHeight * 1.5;
        for (const feature of product.features) {
          // Draw feature bullet
          showcasePage.drawCircle({
            x: 315,
            y: descCurrentY + 4,
            size: 2,
            color: rgb(0.05, 0.65, 0.91), // sky-500 color
          });
          
          // Draw feature text
          showcasePage.drawText(feature, {
            x: 325,
            y: descCurrentY,
            size: 10,
            font: helveticaFont,
            color: rgb(0.4, 0.4, 0.4),
          });
          
          descCurrentY -= lineHeight;
        }
        
        // Update yPos to be below the image
        yPos = yPos - imgHeight - 40;
      } else {
        // No image, just draw description
        // Word wrap the description
        const words = product.description.split(' ');
        let line = '';
        const lineHeight = 14;
        const maxWidth = width - 80; // 40px margin on each side
        
        for (const word of words) {
          const testLine = line + word + ' ';
          const testWidth = helveticaFont.widthOfTextAtSize(testLine, 11);
          
          if (testWidth > maxWidth) {
            showcasePage.drawText(line, {
              x: 40,
              y: yPos,
              size: 11,
              font: helveticaFont,
              color: rgb(0.4, 0.4, 0.4),
            });
            line = word + ' ';
            yPos -= lineHeight;
          } else {
            line = testLine;
          }
        }
        
        if (line) {
          showcasePage.drawText(line, {
            x: 40,
            y: yPos,
            size: 11,
            font: helveticaFont,
            color: rgb(0.4, 0.4, 0.4),
          });
        }
        
        yPos -= lineHeight * 2;
        
        // Draw features title
        showcasePage.drawText('Key Features:', {
          x: 40,
          y: yPos,
          size: 12,
          font: helveticaBold,
          color: rgb(0.1, 0.1, 0.1),
        });
        
        // Draw features
        yPos -= lineHeight * 1.5;
        for (const feature of product.features) {
          // Draw feature bullet
          showcasePage.drawCircle({
            x: 45,
            y: yPos + 4,
            size: 2,
            color: rgb(0.05, 0.65, 0.91), // sky-500 color
          });
          
          // Draw feature text
          showcasePage.drawText(feature, {
            x: 55,
            y: yPos,
            size: 10,
            font: helveticaFont,
            color: rgb(0.4, 0.4, 0.4),
          });
          
          yPos -= lineHeight;
        }
        
        yPos -= 20;
      }
    }
    
    // Add footer
    showcasePage.drawLine({
      start: { x: 40, y: 40 },
      end: { x: width - 40, y: 40 },
      thickness: 1,
      color: rgb(0.9, 0.9, 0.9),
    });
    
    // Add footer text
    showcasePage.drawText('Miami Stairs © 2023 | All Rights Reserved', {
      x: 40,
      y: 25,
      size: 8,
      font: helveticaFont,
      color: rgb(0.6, 0.6, 0.6),
    });
    
    // Add page number
    showcasePage.drawText('3', {
      x: width - 50,
      y: 25,
      size: 9,
      font: helveticaFont,
      color: rgb(0.6, 0.6, 0.6),
    });
    
    // Save the PDF
    const pdfBytes = await pdfDoc.save();
    
    // Ensure the directory exists
    const dir = './output';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Write the PDF to a file
    const outputPath = path.resolve(dir, 'miami-stairs-product-showcase.pdf');
    fs.writeFileSync(outputPath, pdfBytes);
    
    console.log(`Product showcase page created successfully at ${outputPath}`);
    return true;
  } catch (error) {
    console.error('Error creating product showcase page:', error);
    return false;
  }
}

// Run the function
createProductShowcase(); 