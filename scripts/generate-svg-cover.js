const fs = require('fs');
const path = require('path');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// Define theme colors to match MiamiStairs website
const theme = {
  primary: '#0ea5e9', // sky-500 - MiamiStairs blue
  primaryLight: '#bae6fd', // sky-200
  primaryDark: '#0369a1', // sky-700
  accent: '#f59e0b', // amber-500
  accentLight: '#fcd34d', // amber-300
  neutral: '#f8fafc', // slate-50
  neutralDark: '#1e293b', // slate-800
  neutralDarker: '#0f172a', // slate-900
  white: '#ffffff',
  black: '#000000',
  gray: '#64748b', // slate-500
  grayLight: '#cbd5e1', // slate-300
};

// Function to fetch an image and convert it to a data URL
async function fetchImageAsDataURL(url) {
  try {
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString('base64');
    const mimeType = response.headers.get('content-type');
    return `data:${mimeType};base64,${base64}`;
  } catch (error) {
    console.error('Error fetching image:', error);
    return null;
  }
}

// Function to create SVG cover page
async function createSVGCover() {
  try {
    // A4 dimensions in pixels (assuming 96 DPI)
    const width = 794; // 210mm at 96 DPI
    const height = 1123; // 297mm at 96 DPI
    
    // Fetch logo and staircase images from MiamiStairs website
    const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png";
    
    // Use actual staircase images from MiamiStairs website
    const staircase1Url = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Modern%20ARC.jpg-vT8fgUtz9YNm8TH7Fg5tOM2MqkCLwx.jpeg";
    const staircase2Url = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Angle%20ARC.jpg-zSfuudBfrqbvxZrPDa2E95joRc9jvM.jpeg";
    const staircase3Url = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Minimalistic%20ARC.jpg-JIcmjOtbUkrGujQcco3EVkcptrAUzg.jpeg";
    
    const logoDataUrl = await fetchImageAsDataURL(logoUrl);
    const staircase1DataUrl = await fetchImageAsDataURL(staircase1Url);
    const staircase2DataUrl = await fetchImageAsDataURL(staircase2Url);
    const staircase3DataUrl = await fetchImageAsDataURL(staircase3Url);
    
    // Start building SVG string
    let svgString = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <!-- Definitions -->
  <defs>
    <!-- Gradient for background -->
    <linearGradient id="backgroundGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.neutralDarker}" stop-opacity="1"/>
      <stop offset="100%" stop-color="#0c1322" stop-opacity="1"/>
    </linearGradient>
    
    <!-- Gradient for accent panel -->
    <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.primary}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="${theme.primaryDark}" stop-opacity="1"/>
    </linearGradient>
    
    <!-- Gradient for hero image overlay -->
    <linearGradient id="imageOverlayGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${theme.black}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${theme.black}" stop-opacity="0.7"/>
    </linearGradient>
    
    <!-- Pattern for texture -->
    <pattern id="gridPattern" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="${theme.white}" stroke-width="0.5" stroke-opacity="0.1"/>
    </pattern>
    
    <!-- Masks for images -->
    <mask id="heroImageMask">
      <rect x="${width * 0.5}" y="${height * 0.15}" width="${width * 0.45}" height="${height * 0.6}" rx="3" ry="3" fill="white"/>
    </mask>
    
    <mask id="smallImage1Mask">
      <rect x="${width * 0.05}" y="${height * 0.55}" width="${width * 0.18}" height="${width * 0.12}" rx="3" ry="3" fill="white"/>
    </mask>
    
    <mask id="smallImage2Mask">
      <rect x="${width * 0.25}" y="${height * 0.55}" width="${width * 0.18}" height="${width * 0.12}" rx="3" ry="3" fill="white"/>
    </mask>
    
    <mask id="smallImage3Mask">
      <rect x="${width * 0.05}" y="${height * 0.7}" width="${width * 0.38}" height="${width * 0.15}" rx="3" ry="3" fill="white"/>
    </mask>
    
    <!-- Clip path for diagonal section -->
    <clipPath id="diagonalClip">
      <polygon points="0,${height} ${width},${height} ${width},${height * 0.85} 0,${height * 0.95}"/>
    </clipPath>
    
    <!-- Filter for drop shadow -->
    <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
      <feOffset dx="2" dy="2" result="offsetblur"/>
      <feComponentTransfer>
        <feFuncA type="linear" slope="0.3"/>
      </feComponentTransfer>
      <feMerge>
        <feMergeNode/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  
  <!-- Background -->
  <rect x="0" y="0" width="${width}" height="${height}" fill="url(#backgroundGradient)"/>
  
  <!-- Pattern overlay -->
  <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gridPattern)" fill-opacity="0.15"/>
  
  <!-- Accent diagonal section at bottom -->
  <g clip-path="url(#diagonalClip)">
    <rect x="0" y="${height * 0.85}" width="${width}" height="${height * 0.15}" fill="url(#accentGradient)"/>
    <rect x="0" y="${height * 0.85}" width="${width}" height="${height * 0.15}" fill="url(#gridPattern)" fill-opacity="0.1"/>
  </g>
  
  <!-- Vertical accent bar -->
  <rect x="0" y="0" width="${width * 0.015}" height="${height}" fill="${theme.primary}"/>
  
  <!-- Header section -->
  <rect x="0" y="0" width="${width}" height="${height * 0.1}" fill="${theme.neutralDarker}" fill-opacity="0.7"/>
  
  <!-- Logo with shadow effect -->
  ${logoDataUrl ? `
  <g filter="url(#dropShadow)">
    <image href="${logoDataUrl}" x="${width * 0.05}" y="${height * 0.02}" width="${width * 0.25}" height="auto"/>
  </g>` : ''}
  
  <!-- Hero image with frame effect -->
  ${staircase1DataUrl ? `
  <g>
    <!-- Shadow effect for depth -->
    <rect x="${width * 0.5 + 4}" y="${height * 0.15 + 4}" width="${width * 0.45}" height="${height * 0.6}" rx="3" ry="3" fill="${theme.black}" fill-opacity="0.3"/>
    
    <!-- Main image -->
    <image href="${staircase1DataUrl}" x="${width * 0.5}" y="${height * 0.15}" width="${width * 0.45}" height="${height * 0.6}" preserveAspectRatio="xMidYMid slice" mask="url(#heroImageMask)"/>
    
    <!-- Border -->
    <rect x="${width * 0.5}" y="${height * 0.15}" width="${width * 0.45}" height="${height * 0.6}" rx="3" ry="3" fill="none" stroke="${theme.primary}" stroke-width="2"/>
    
    <!-- Gradient overlay for better text contrast -->
    <rect x="${width * 0.5}" y="${height * 0.15}" width="${width * 0.45}" height="${height * 0.6}" rx="3" ry="3" fill="url(#imageOverlayGradient)"/>
  </g>` : ''}
  
  <!-- Decorative elements -->
  <!-- Top corner accent -->
  <polygon points="${width * 0.5 - 15},${height * 0.15 - 15} ${width * 0.5 + 30},${height * 0.15 - 15} ${width * 0.5 - 15},${height * 0.15 + 30}" fill="${theme.primary}" fill-opacity="0.9"/>
  
  <!-- Bottom corner accent -->
  <polygon points="${width * 0.95 + 15},${height * 0.75 + 15} ${width * 0.95 - 30},${height * 0.75 + 15} ${width * 0.95 + 15},${height * 0.75 - 30}" fill="${theme.primary}" fill-opacity="0.9"/>
  
  <!-- Horizontal accent lines -->
  <rect x="${width * 0.05}" y="${height * 0.12}" width="${width * 0.35}" height="1" fill="${theme.primary}" fill-opacity="0.7"/>
  <rect x="${width * 0.05}" y="${height * 0.53}" width="${width * 0.35}" height="1" fill="${theme.primary}" fill-opacity="0.7"/>
  
  <!-- Main content section -->
  <!-- Catalog label with accent -->
  <g>
    <rect x="${width * 0.05}" y="${height * 0.17}" width="160" height="24" fill="${theme.primary}" fill-opacity="0.2"/>
    <text x="${width * 0.055}" y="${height * 0.188}" fill="${theme.primary}" font-family="Arial, sans-serif" font-size="16" text-transform="uppercase" letter-spacing="2" font-weight="bold">Product Catalog 2023</text>
  </g>
  
  <!-- Main title with enhanced typography -->
  <g filter="url(#dropShadow)">
    <text x="${width * 0.05}" y="${height * 0.25}" fill="${theme.white}" font-family="Arial, sans-serif" font-size="52" font-weight="bold" letter-spacing="1">Architectural</text>
    <text x="${width * 0.05}" y="${height * 0.31}" fill="${theme.white}" font-family="Arial, sans-serif" font-size="52" font-weight="bold" letter-spacing="1">Staircase Solutions</text>
  </g>
  
  <!-- Decorative line with enhanced style -->
  <rect x="${width * 0.05}" y="${height * 0.33}" width="120" height="4" fill="${theme.primary}"/>
  <rect x="${width * 0.05 + 120}" y="${height * 0.33}" width="30" height="4" fill="${theme.primary}" fill-opacity="0.5"/>
  
  <!-- Subtitle with enhanced typography -->
  <text x="${width * 0.05}" y="${height * 0.38}" fill="${theme.primaryLight}" font-family="Arial, sans-serif" font-size="20" font-style="italic">Elevating spaces with precision</text>
  <text x="${width * 0.05}" y="${height * 0.41}" fill="${theme.primaryLight}" font-family="Arial, sans-serif" font-size="20" font-style="italic">engineering and timeless design</text>
  
  <!-- Feature list with enhanced styling -->`;
  
    // Add features
    const features = [
      'Custom design and engineering',
      'Premium materials and finishes',
      'Precision installation',
      'Architectural statement pieces'
    ];
    
    features.forEach((feature, index) => {
      svgString += `
  <!-- Feature ${index + 1} -->
  <g>
    <circle cx="${width * 0.06}" cy="${height * 0.45 + (index * 30)}" r="5" fill="${theme.primary}"/>
    <text x="${width * 0.08}" y="${height * 0.455 + (index * 30)}" fill="${theme.white}" font-family="Arial, sans-serif" font-size="16">${feature}</text>
  </g>`;
    });
    
    // Add additional staircase images with frame effects - positioned after features
    svgString += `
  
  <!-- Additional staircase images with frame effects -->
  ${staircase2DataUrl ? `
  <g>
    <!-- Shadow effect -->
    <rect x="${width * 0.05 + 2}" y="${height * 0.55 + 2}" width="${width * 0.18}" height="${width * 0.12}" rx="3" ry="3" fill="${theme.black}" fill-opacity="0.3"/>
    
    <!-- Image -->
    <image href="${staircase2DataUrl}" x="${width * 0.05}" y="${height * 0.55}" width="${width * 0.18}" height="${width * 0.12}" preserveAspectRatio="xMidYMid slice" mask="url(#smallImage1Mask)"/>
    
    <!-- Border -->
    <rect x="${width * 0.05}" y="${height * 0.55}" width="${width * 0.18}" height="${width * 0.12}" rx="3" ry="3" fill="none" stroke="${theme.white}" stroke-width="1"/>
  </g>` : ''}
  
  ${staircase3DataUrl ? `
  <g>
    <!-- Shadow effect -->
    <rect x="${width * 0.25 + 2}" y="${height * 0.55 + 2}" width="${width * 0.18}" height="${width * 0.12}" rx="3" ry="3" fill="${theme.black}" fill-opacity="0.3"/>
    
    <!-- Image -->
    <image href="${staircase3DataUrl}" x="${width * 0.25}" y="${height * 0.55}" width="${width * 0.18}" height="${width * 0.12}" preserveAspectRatio="xMidYMid slice" mask="url(#smallImage2Mask)"/>
    
    <!-- Border -->
    <rect x="${width * 0.25}" y="${height * 0.55}" width="${width * 0.18}" height="${width * 0.12}" rx="3" ry="3" fill="none" stroke="${theme.white}" stroke-width="1"/>
  </g>` : ''}
  
  ${staircase1DataUrl ? `
  <g>
    <!-- Shadow effect -->
    <rect x="${width * 0.05 + 2}" y="${height * 0.7 + 2}" width="${width * 0.38}" height="${width * 0.15}" rx="3" ry="3" fill="${theme.black}" fill-opacity="0.3"/>
    
    <!-- Image -->
    <image href="${staircase1DataUrl}" x="${width * 0.05}" y="${height * 0.7}" width="${width * 0.38}" height="${width * 0.15}" preserveAspectRatio="xMidYMid slice" mask="url(#smallImage3Mask)"/>
    
    <!-- Border -->
    <rect x="${width * 0.05}" y="${height * 0.7}" width="${width * 0.38}" height="${width * 0.15}" rx="3" ry="3" fill="none" stroke="${theme.white}" stroke-width="1"/>
  </g>` : ''}
  
  <!-- Image captions with enhanced styling -->
  <g>
    <text x="${width * 0.725}" y="${height * 0.76}" fill="${theme.white}" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle">Modern Architectural</text>
    <text x="${width * 0.725}" y="${height * 0.79}" fill="${theme.white}" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle">Staircases</text>
    <rect x="${width * 0.725 - 50}" y="${height * 0.8}" width="100" height="2" fill="${theme.primary}"/>
    <text x="${width * 0.725}" y="${height * 0.83}" fill="${theme.primaryLight}" font-family="Arial, sans-serif" font-size="16" text-anchor="middle" font-style="italic">Where form meets function in modern design</text>
  </g>
  
  <!-- Footer content with enhanced styling -->
  <g>
    <rect x="0" y="${height * 0.9}" width="${width}" height="${height * 0.1}" fill="${theme.neutralDarker}" fill-opacity="0.3"/>
    <text x="${width * 0.5}" y="${height * 0.93}" fill="${theme.white}" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle" letter-spacing="2">MIAMI STAIRS</text>
    <text x="${width * 0.5}" y="${height * 0.96}" fill="${theme.white}" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">www.miamistairs.com | info@miamistairs.com | (305) 555-1234</text>
  </g>
  
  <!-- Small decorative elements -->
  <circle cx="${width * 0.3}" cy="${height * 0.93}" r="3" fill="${theme.primary}"/>
  <circle cx="${width * 0.7}" cy="${height * 0.93}" r="3" fill="${theme.primary}"/>
</svg>`;
    
    // Ensure output directory exists
    const dir = './output';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Save SVG file
    const svgPath = path.resolve(dir, 'miami-stairs-svg-cover.svg');
    fs.writeFileSync(svgPath, svgString);
    console.log(`SVG cover created successfully at ${svgPath}`);
    
    // Create HTML file for browser-based conversion
    await createBrowserVersionForSVGtoPDF();
    
    return true;
  } catch (error) {
    console.error('Error creating SVG cover:', error);
    return false;
  }
}

// Create a browser-compatible version for SVG to PDF conversion
async function createBrowserVersionForSVGtoPDF() {
  try {
    // Create HTML file that will convert the SVG to PDF
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MiamiStairs SVG to PDF Converter</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/svg2pdf.js/2.2.0/svg2pdf.min.js"></script>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f8fafc;
      color: #0f172a;
    }
    h1 {
      color: #0ea5e9;
      text-align: center;
      margin-bottom: 30px;
    }
    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      background-color: white;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      padding: 30px;
    }
    .svg-preview {
      border: 1px solid #cbd5e1;
      margin: 20px 0;
      max-width: 100%;
      height: auto;
      border-radius: 5px;
      overflow: hidden;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
    button {
      background-color: #0ea5e9;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 5px;
      cursor: pointer;
      font-size: 16px;
      font-weight: bold;
      transition: background-color 0.2s;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    button:hover {
      background-color: #0369a1;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
    .info {
      margin-top: 20px;
      padding: 15px;
      background-color: #f1f5f9;
      border-radius: 5px;
      font-size: 14px;
      line-height: 1.5;
    }
    .logo {
      max-width: 200px;
      margin-bottom: 20px;
    }
    footer {
      margin-top: 30px;
      text-align: center;
      font-size: 12px;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div class="container">
    <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png" alt="MiamiStairs Logo" class="logo">
    <h1>MiamiStairs SVG Cover Preview</h1>
    <div id="svgContainer" class="svg-preview"></div>
    <button id="convertBtn">Convert to PDF</button>
    <div class="info">
      <p>This page displays the SVG cover design for the MiamiStairs product catalog and allows you to convert it to PDF.</p>
      <p>The SVG format provides vector graphics that scale perfectly at any resolution, ensuring the highest quality for your catalog.</p>
    </div>
    <footer>
      MiamiStairs © 2023 | www.miamistairs.com
    </footer>
  </div>
  
  <script>
    // Load the SVG
    async function loadSVG() {
      try {
        const response = await fetch('./miami-stairs-svg-cover.svg');
        const svgString = await response.text();
        
        // Add SVG to the container
        const container = document.getElementById('svgContainer');
        container.innerHTML = svgString;
        
        // Adjust SVG to fit container
        const svgElement = container.querySelector('svg');
        svgElement.setAttribute('width', '100%');
        svgElement.setAttribute('height', 'auto');
        svgElement.style.maxHeight = '600px';
      } catch (error) {
        console.error('Error loading SVG:', error);
      }
    }
    
    // Function to convert SVG to PDF
    async function convertSVGtoPDF() {
      try {
        // Get the SVG element
        const svgElement = document.querySelector('svg');
        
        // Create a new jsPDF instance
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        });
        
        // Convert SVG to PDF
        await window.svg2pdf(svgElement, doc, {
          x: 0,
          y: 0,
          width: 210,
          height: 297
        });
        
        // Save the PDF
        doc.save('miami-stairs-svg-cover.pdf');
        
        console.log('PDF created successfully');
      } catch (error) {
        console.error('Error converting SVG to PDF:', error);
      }
    }
    
    // Load SVG when page loads
    window.addEventListener('DOMContentLoaded', loadSVG);
    
    // Add event listener to convert button
    document.getElementById('convertBtn').addEventListener('click', convertSVGtoPDF);
  </script>
</body>
</html>
`;
    
    // Save the HTML file
    const htmlPath = path.resolve('./output', 'svg-to-pdf-converter.html');
    fs.writeFileSync(htmlPath, htmlContent);
    
    console.log(`HTML converter created at ${htmlPath}`);
    console.log('Open this file in a browser to convert the SVG to PDF');
    
    return true;
  } catch (error) {
    console.error('Error creating HTML converter:', error);
    return false;
  }
}

// Run the main function
createSVGCover(); 