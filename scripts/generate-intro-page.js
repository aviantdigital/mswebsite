const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// Function to fetch an image from a URL
async function fetchImageAsBuffer(url) {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}

// Services data
const services = [
  {
    title: "Custom Staircase Design",
    description: "Bespoke designs tailored to your space and style preferences, created by our expert designers to perfectly complement your architecture."
  },
  {
    title: "Precision Installation",
    description: "Expert installation ensuring perfect fit and finish, with meticulous attention to detail for a flawless result."
  },
  {
    title: "Finishing & Refinishing",
    description: "High-quality finishes and refinishing services for existing staircases, bringing new life to your space with premium materials."
  },
  {
    title: "Staircase Renovation",
    description: "Transform your existing staircase with our renovation services, updating the look and functionality while maintaining structural integrity."
  },
];

// Function to create the introduction page
async function createIntroPage() {
  try {
    // Create a new PDF document
    const pdfDoc = await PDFDocument.create();
    
    // Add fonts
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    
    // Fetch logo
    const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png";
    const logoBuffer = await fetchImageAsBuffer(logoUrl);
    const logoImage = await pdfDoc.embedPng(logoBuffer);
    
    // Create intro page
    const introPage = pdfDoc.addPage([595.28, 841.89]); // A4 size
    const { width, height } = introPage.getSize();
    
    // Add header with logo
    introPage.drawImage(logoImage, {
      x: 40,
      y: height - 60,
      width: 120,
      height: 120 * (logoImage.height / logoImage.width),
    });
    
    // Add header text
    introPage.drawText('Product Catalog 2023', {
      x: width - 150,
      y: height - 40,
      size: 10,
      font: helveticaFont,
      color: rgb(0.4, 0.4, 0.4),
    });
    
    // Add header line
    introPage.drawLine({
      start: { x: 40, y: height - 70 },
      end: { x: width - 40, y: height - 70 },
      thickness: 1,
      color: rgb(0.9, 0.9, 0.9),
    });
    
    // Add about section title
    introPage.drawText('About Miami Stairs', {
      x: 40,
      y: height - 120,
      size: 24,
      font: helveticaBold,
      color: rgb(0.1, 0.1, 0.1),
    });
    
    // Add section title underline
    introPage.drawRectangle({
      x: 40,
      y: height - 130,
      width: 60,
      height: 3,
      color: rgb(0.05, 0.65, 0.91), // sky-500 color
    });
    
    // Add section subtitle
    introPage.drawText('Crafting Architectural Excellence', {
      x: 40,
      y: height - 150,
      size: 16,
      font: helveticaBold,
      color: rgb(0.05, 0.65, 0.91), // sky-500 color
    });
    
    // Add intro paragraphs
    const paragraphs = [
      'Welcome to Miami Stairs, where we combine artistry with engineering precision to create staircases that elevate your space. We are South Florida\'s premier provider of custom staircase design and installation services, specializing in modern, luxury staircases that become the centerpiece of any home or commercial space.',
      'Our team of skilled designers and craftsmen work closely with clients to create bespoke staircase solutions that perfectly complement their architectural vision and lifestyle needs. From sleek mono-beam designs to elegant floating staircases, we offer a wide range of options to suit any aesthetic preference.',
      'At Miami Stairs, we pride ourselves on our attention to detail, commitment to quality, and dedication to customer satisfaction. Every staircase we create is built to the highest standards of craftsmanship and designed to stand the test of time.'
    ];
    
    let yPos = height - 180;
    for (const paragraph of paragraphs) {
      // Word wrap the paragraph to fit within the page width
      const words = paragraph.split(' ');
      let line = '';
      const lineHeight = 16;
      const maxWidth = width - 80; // 40px margin on each side
      
      for (const word of words) {
        const testLine = line + word + ' ';
        const testWidth = helveticaFont.widthOfTextAtSize(testLine, 11);
        
        if (testWidth > maxWidth) {
          introPage.drawText(line, {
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
        introPage.drawText(line, {
          x: 40,
          y: yPos,
          size: 11,
          font: helveticaFont,
          color: rgb(0.4, 0.4, 0.4),
        });
      }
      
      yPos -= lineHeight * 1.5; // Add extra space between paragraphs
    }
    
    // Add services section title
    introPage.drawText('Our Services', {
      x: 40,
      y: yPos - 20,
      size: 24,
      font: helveticaBold,
      color: rgb(0.1, 0.1, 0.1),
    });
    
    // Add section title underline
    introPage.drawRectangle({
      x: 40,
      y: yPos - 30,
      width: 60,
      height: 3,
      color: rgb(0.05, 0.65, 0.91), // sky-500 color
    });
    
    // Add section subtitle
    introPage.drawText('Comprehensive Staircase Solutions', {
      x: 40,
      y: yPos - 50,
      size: 16,
      font: helveticaBold,
      color: rgb(0.05, 0.65, 0.91), // sky-500 color
    });
    
    // Add services
    yPos = yPos - 80;
    for (const service of services) {
      // Draw service bullet
      introPage.drawCircle({
        x: 50,
        y: yPos + 6,
        size: 6,
        color: rgb(0.05, 0.65, 0.91), // sky-500 color
      });
      
      // Draw service title
      introPage.drawText(service.title, {
        x: 70,
        y: yPos,
        size: 14,
        font: helveticaBold,
        color: rgb(0.1, 0.1, 0.1),
      });
      
      // Word wrap the service description
      const words = service.description.split(' ');
      let line = '';
      const lineHeight = 14;
      const maxWidth = width - 110; // 70px left margin + 40px right margin
      
      yPos -= 20;
      
      for (const word of words) {
        const testLine = line + word + ' ';
        const testWidth = helveticaFont.widthOfTextAtSize(testLine, 10);
        
        if (testWidth > maxWidth) {
          introPage.drawText(line, {
            x: 70,
            y: yPos,
            size: 10,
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
        introPage.drawText(line, {
          x: 70,
          y: yPos,
          size: 10,
          font: helveticaFont,
          color: rgb(0.4, 0.4, 0.4),
        });
      }
      
      yPos -= lineHeight * 2; // Add extra space between services
    }
    
    // Add footer
    introPage.drawLine({
      start: { x: 40, y: 40 },
      end: { x: width - 40, y: 40 },
      thickness: 1,
      color: rgb(0.9, 0.9, 0.9),
    });
    
    // Add footer text
    introPage.drawText('Miami Stairs © 2023 | All Rights Reserved', {
      x: 40,
      y: 25,
      size: 8,
      font: helveticaFont,
      color: rgb(0.6, 0.6, 0.6),
    });
    
    // Add page number
    introPage.drawText('1', {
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
    const outputPath = path.resolve(dir, 'miami-stairs-intro.pdf');
    fs.writeFileSync(outputPath, pdfBytes);
    
    console.log(`Introduction page created successfully at ${outputPath}`);
    return true;
  } catch (error) {
    console.error('Error creating introduction page:', error);
    return false;
  }
}

// Run the function
createIntroPage(); 