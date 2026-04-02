const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// Mock data for the catalog (based on the website's data)
const monoBeamDesigns = [
  {
    title: "Angle ARC",
    description: "A bold, angular mono-beam design that makes a striking statement with its black central beam and glass railings.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Angle%20ARC.jpg-zSfuudBfrqbvxZrPDa2E95joRc9jvM.jpeg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "Minimalistic ARC",
    description: "Clean lines and subtle curves create a sleek, contemporary mono-beam look enhanced by natural light.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Minimalistic%20ARC.jpg-JIcmjOtbUkrGujQcco3EVkcptrAUzg.jpeg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "Modern ARC",
    description: "A perfect blend of form and function featuring an exposed mono-beam structure and floating wooden treads.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Modern%20ARC.jpg-vT8fgUtz9YNm8TH7Fg5tOM2MqkCLwx.jpeg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "Seamless ARC",
    description: "Industrial-chic mono-beam design with smooth transitions between elements for a cohesive look.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Seamless%20ARC.jpg-hgvBQrbPHn5oA661eMl9BD0eVsC45B.jpeg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
  {
    title: "Tower ARC",
    description: "Ultra-modern floating mono-beam design with integrated lighting and minimalist glass railings.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tower%20ARC.jpg-F9LKDHT7XblzZp8YRji1x4YasuTseG.jpeg",
    specs: {
      material: "Mild Steel",
      finish: "Powder Coat",
      treadMaterial: "Variety to Choose from",
      railing: "10mm tempered glass with stainless steel hardware"
    }
  },
];

// Function to fetch an image from a URL
async function fetchImageAsBuffer(url) {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}

// Function to create the PDF catalog
async function createCatalog() {
  // Create a new PDF document
  const pdfDoc = await PDFDocument.create();
  
  // Add fonts
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  // Fetch logo and cover image
  const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png";
  const coverImageUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Modern%20ARC.jpg-vT8fgUtz9YNm8TH7Fg5tOM2MqkCLwx.jpeg";
  
  try {
    // Fetch images
    const logoBuffer = await fetchImageAsBuffer(logoUrl);
    const coverImageBuffer = await fetchImageAsBuffer(coverImageUrl);
    
    // Embed images
    const logoImage = await pdfDoc.embedPng(logoBuffer);
    const coverImage = await pdfDoc.embedJpg(coverImageBuffer);
    
    // Cover page
    const coverPage = pdfDoc.addPage([595.28, 841.89]); // A4 size
    
    // Draw cover image with overlay
    const { width, height } = coverPage.getSize();
    coverPage.drawImage(coverImage, {
      x: 0,
      y: 0,
      width: width,
      height: height,
      opacity: 0.5,
    });
    
    // Add dark overlay
    coverPage.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: height,
      color: rgb(0, 0, 0),
      opacity: 0.6,
    });
    
    // Add logo
    const logoWidth = 250;
    const logoHeight = logoWidth * (logoImage.height / logoImage.width);
    coverPage.drawImage(logoImage, {
      x: (width - logoWidth) / 2,
      y: height - 300,
      width: logoWidth,
      height: logoHeight,
    });
    
    // Add title
    coverPage.drawText('PRODUCT CATALOG', {
      x: width / 2 - 150,
      y: height - 350,
      size: 36,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
    
    // Add subtitle
    coverPage.drawText('Modern Luxury Staircases', {
      x: width / 2 - 100,
      y: height - 400,
      size: 18,
      font: helveticaFont,
      color: rgb(1, 1, 1),
    });
    
    // Introduction page
    const introPage = pdfDoc.addPage([595.28, 841.89]);
    
    // Add about section
    introPage.drawText('About Miami Stairs', {
      x: 50,
      y: height - 70,
      size: 24,
      font: helveticaBold,
      color: rgb(0.2, 0.2, 0.2),
    });
    
    // Add horizontal line
    introPage.drawLine({
      start: { x: 50, y: height - 80 },
      end: { x: width - 50, y: height - 80 },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    });
    
    // Add intro text
    const introText = `
Welcome to Miami Stairs, where we combine artistry with engineering precision to create staircases that elevate your space. 
We are South Florida's premier provider of custom staircase design and installation services, specializing in modern, 
luxury staircases that become the centerpiece of any home or commercial space.

Our team of skilled designers and craftsmen work closely with clients to create bespoke staircase solutions that 
perfectly complement their architectural vision and lifestyle needs. From sleek mono-beam designs to elegant 
floating staircases, we offer a wide range of options to suit any aesthetic preference.

At Miami Stairs, we pride ourselves on our attention to detail, commitment to quality, and dedication to customer 
satisfaction. Every staircase we create is built to the highest standards of craftsmanship and designed to stand 
the test of time.
    `;
    
    introPage.drawText(introText, {
      x: 50,
      y: height - 120,
      size: 12,
      font: helveticaFont,
      color: rgb(0.3, 0.3, 0.3),
      lineHeight: 18,
      maxWidth: width - 100,
    });
    
    // Add services section
    introPage.drawText('Our Services', {
      x: 50,
      y: height - 300,
      size: 24,
      font: helveticaBold,
      color: rgb(0.2, 0.2, 0.2),
    });
    
    // Add horizontal line
    introPage.drawLine({
      start: { x: 50, y: height - 310 },
      end: { x: width - 50, y: height - 310 },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    });
    
    // Add services text
    const services = [
      '• Custom Staircase Design: Bespoke designs tailored to your space and style preferences.',
      '• Precision Installation: Expert installation ensuring perfect fit and finish.',
      '• Finishing & Refinishing: High-quality finishes and refinishing services for existing staircases.',
      '• Staircase Renovation: Transform your existing staircase with our renovation services.'
    ];
    
    let yPos = height - 340;
    for (const service of services) {
      introPage.drawText(service, {
        x: 50,
        y: yPos,
        size: 12,
        font: helveticaFont,
        color: rgb(0.3, 0.3, 0.3),
      });
      yPos -= 30;
    }
    
    // Add page number
    introPage.drawText('1', {
      x: width - 50,
      y: 30,
      size: 10,
      font: helveticaFont,
      color: rgb(0.6, 0.6, 0.6),
    });
    
    // Designs pages
    // First designs page
    const designsPage1 = pdfDoc.addPage([595.28, 841.89]);
    
    // Add designs section title
    designsPage1.drawText('Mono-Beam Designs', {
      x: 50,
      y: height - 70,
      size: 24,
      font: helveticaBold,
      color: rgb(0.2, 0.2, 0.2),
    });
    
    // Add horizontal line
    designsPage1.drawLine({
      start: { x: 50, y: height - 80 },
      end: { x: width - 50, y: height - 80 },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    });
    
    // Add intro text
    designsPage1.drawText('Our mono-beam staircase designs combine structural integrity with minimalist aesthetics. These staircases feature a single central support beam, creating a sleek, contemporary look that maximizes visual space and light flow.', {
      x: 50,
      y: height - 120,
      size: 12,
      font: helveticaFont,
      color: rgb(0.3, 0.3, 0.3),
      lineHeight: 18,
      maxWidth: width - 100,
    });
    
    // Add designs (first 3)
    const designsPerPage = 3;
    const designsFirstPage = monoBeamDesigns.slice(0, designsPerPage);
    
    // Fetch and embed design images
    for (let i = 0; i < designsFirstPage.length; i++) {
      const design = designsFirstPage[i];
      const designImageBuffer = await fetchImageAsBuffer(design.image);
      const designImage = await pdfDoc.embedJpg(designImageBuffer);
      
      const yStart = height - 180 - (i * 220);
      
      // Draw design image
      designsPage1.drawImage(designImage, {
        x: 50,
        y: yStart - 120,
        width: 200,
        height: 120,
      });
      
      // Draw design title
      designsPage1.drawText(design.title, {
        x: 270,
        y: yStart,
        size: 16,
        font: helveticaBold,
        color: rgb(0.2, 0.2, 0.2),
      });
      
      // Draw design description
      designsPage1.drawText(design.description, {
        x: 270,
        y: yStart - 25,
        size: 10,
        font: helveticaFont,
        color: rgb(0.3, 0.3, 0.3),
        lineHeight: 14,
        maxWidth: 250,
      });
      
      // Draw specs title
      designsPage1.drawText('Specifications:', {
        x: 270,
        y: yStart - 70,
        size: 10,
        font: helveticaBold,
        color: rgb(0.2, 0.2, 0.2),
      });
      
      // Draw specs
      const specs = [
        `Material: ${design.specs.material}`,
        `Finish: ${design.specs.finish}`,
        `Tread Material: ${design.specs.treadMaterial}`,
        `Railing: ${design.specs.railing}`
      ];
      
      let specYPos = yStart - 85;
      for (const spec of specs) {
        designsPage1.drawText(spec, {
          x: 270,
          y: specYPos,
          size: 9,
          font: helveticaFont,
          color: rgb(0.3, 0.3, 0.3),
        });
        specYPos -= 15;
      }
    }
    
    // Add page number
    designsPage1.drawText('2', {
      x: width - 50,
      y: 30,
      size: 10,
      font: helveticaFont,
      color: rgb(0.6, 0.6, 0.6),
    });
    
    // Second designs page
    const designsPage2 = pdfDoc.addPage([595.28, 841.89]);
    
    // Add designs section title
    designsPage2.drawText('Mono-Beam Designs (Continued)', {
      x: 50,
      y: height - 70,
      size: 24,
      font: helveticaBold,
      color: rgb(0.2, 0.2, 0.2),
    });
    
    // Add horizontal line
    designsPage2.drawLine({
      start: { x: 50, y: height - 80 },
      end: { x: width - 50, y: height - 80 },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    });
    
    // Add remaining designs
    const designsSecondPage = monoBeamDesigns.slice(designsPerPage);
    
    // Fetch and embed design images
    for (let i = 0; i < designsSecondPage.length; i++) {
      const design = designsSecondPage[i];
      const designImageBuffer = await fetchImageAsBuffer(design.image);
      const designImage = await pdfDoc.embedJpg(designImageBuffer);
      
      const yStart = height - 120 - (i * 220);
      
      // Draw design image
      designsPage2.drawImage(designImage, {
        x: 50,
        y: yStart - 120,
        width: 200,
        height: 120,
      });
      
      // Draw design title
      designsPage2.drawText(design.title, {
        x: 270,
        y: yStart,
        size: 16,
        font: helveticaBold,
        color: rgb(0.2, 0.2, 0.2),
      });
      
      // Draw design description
      designsPage2.drawText(design.description, {
        x: 270,
        y: yStart - 25,
        size: 10,
        font: helveticaFont,
        color: rgb(0.3, 0.3, 0.3),
        lineHeight: 14,
        maxWidth: 250,
      });
      
      // Draw specs title
      designsPage2.drawText('Specifications:', {
        x: 270,
        y: yStart - 70,
        size: 10,
        font: helveticaBold,
        color: rgb(0.2, 0.2, 0.2),
      });
      
      // Draw specs
      const specs = [
        `Material: ${design.specs.material}`,
        `Finish: ${design.specs.finish}`,
        `Tread Material: ${design.specs.treadMaterial}`,
        `Railing: ${design.specs.railing}`
      ];
      
      let specYPos = yStart - 85;
      for (const spec of specs) {
        designsPage2.drawText(spec, {
          x: 270,
          y: specYPos,
          size: 9,
          font: helveticaFont,
          color: rgb(0.3, 0.3, 0.3),
        });
        specYPos -= 15;
      }
    }
    
    // Add page number
    designsPage2.drawText('3', {
      x: width - 50,
      y: 30,
      size: 10,
      font: helveticaFont,
      color: rgb(0.6, 0.6, 0.6),
    });
    
    // Contact page
    const contactPage = pdfDoc.addPage([595.28, 841.89]);
    
    // Add light gray background
    contactPage.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: height,
      color: rgb(0.97, 0.97, 0.97),
    });
    
    // Add contact section title
    contactPage.drawText('Contact Us', {
      x: width / 2 - 70,
      y: height - 200,
      size: 24,
      font: helveticaBold,
      color: rgb(0.2, 0.2, 0.2),
    });
    
    // Add company name
    contactPage.drawText('Miami Stairs', {
      x: width / 2 - 60,
      y: height - 250,
      size: 16,
      font: helveticaBold,
      color: rgb(0.2, 0.2, 0.2),
    });
    
    // Add contact info
    const contactInfo = [
      '123 Design Avenue, Miami, FL 33101',
      'Phone: (305) 555-1234',
      'Email: info@miamisstairs.com',
      'Website: www.miamisstairs.com'
    ];
    
    let contactYPos = height - 280;
    for (const info of contactInfo) {
      contactPage.drawText(info, {
        x: width / 2 - 100,
        y: contactYPos,
        size: 14,
        font: helveticaFont,
        color: rgb(0.3, 0.3, 0.3),
      });
      contactYPos -= 25;
    }
    
    // Add consultation text
    contactPage.drawText('Schedule a consultation today to discuss your custom staircase project.', {
      x: width / 2 - 200,
      y: height - 400,
      size: 14,
      font: helveticaFont,
      color: rgb(0.3, 0.3, 0.3),
    });
    
    contactPage.drawText('Our team of experts is ready to help you create the perfect staircase for your space.', {
      x: width / 2 - 220,
      y: height - 425,
      size: 14,
      font: helveticaFont,
      color: rgb(0.3, 0.3, 0.3),
    });
    
    // Add hours title
    contactPage.drawText('Hours of Operation', {
      x: width / 2 - 80,
      y: height - 500,
      size: 16,
      font: helveticaBold,
      color: rgb(0.2, 0.2, 0.2),
    });
    
    // Add hours
    const hours = [
      'Monday - Friday: 9:00 AM - 6:00 PM',
      'Saturday: 10:00 AM - 4:00 PM',
      'Sunday: Closed'
    ];
    
    let hoursYPos = height - 530;
    for (const hour of hours) {
      contactPage.drawText(hour, {
        x: width / 2 - 100,
        y: hoursYPos,
        size: 14,
        font: helveticaFont,
        color: rgb(0.3, 0.3, 0.3),
      });
      hoursYPos -= 25;
    }
    
    // Add page number
    contactPage.drawText('4', {
      x: width - 50,
      y: 30,
      size: 10,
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
    const outputPath = path.resolve(dir, 'miami-stairs-catalog.pdf');
    fs.writeFileSync(outputPath, pdfBytes);
    
    console.log(`PDF catalog created successfully at ${outputPath}`);
  } catch (error) {
    console.error('Error creating PDF catalog:', error);
  }
}

// Run the function
createCatalog(); 