const React = require('react');
const ReactPDF = require('@react-pdf/renderer');
const { Document, Page, Text, View, StyleSheet, Image } = ReactPDF;
const fs = require('fs');
const path = require('path');

// Define theme colors for luxury architectural aesthetic
const theme = {
  primary: '#0ea5e9', // sky-500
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

// Create styles for a modern luxury catalog
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: theme.white,
    padding: 0,
  },
  // Main container with split design
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  // Left panel (content section)
  leftPanel: {
    width: '40%',
    height: '100%',
    backgroundColor: theme.neutralDarker,
    padding: 40,
    position: 'relative',
  },
  // Right panel (image section)
  rightPanel: {
    width: '60%',
    height: '100%',
    position: 'relative',
  },
  // Main image styling
  mainImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  // Overlay for the image
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  // Logo styling
  logo: {
    width: 150,
    height: 'auto',
    marginBottom: 60,
  },
  // Catalog label
  catalogLabel: {
    color: theme.grayLight,
    fontSize: 14,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
    opacity: 0.9,
  },
  // Main title
  title: {
    color: theme.white,
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 16,
    lineHeight: 1.2,
  },
  // Decorative line
  decorativeLine: {
    width: 60,
    height: 4,
    backgroundColor: theme.primary,
    marginBottom: 20,
  },
  // Subtitle
  subtitle: {
    color: theme.primaryLight,
    fontSize: 18,
    marginBottom: 30,
    lineHeight: 1.4,
  },
  // Feature list container
  featureList: {
    marginTop: 30,
    marginBottom: 40,
  },
  // Feature item
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  // Feature dot
  featureDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.primary,
    marginRight: 10,
  },
  // Feature text
  featureText: {
    color: theme.white,
    fontSize: 14,
    opacity: 0.9,
  },
  // Year badge
  yearBadge: {
    position: 'absolute',
    bottom: 40,
    left: 40,
    backgroundColor: theme.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
  },
  // Year text
  yearText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Decorative elements
  decorativeElement: {
    position: 'absolute',
    backgroundColor: theme.primary,
    zIndex: 3,
  },
  // Top right decorative element
  topRightDecoration: {
    top: 40,
    right: 40,
    width: 100,
    height: 4,
  },
  // Bottom right decorative element
  bottomRightDecoration: {
    bottom: 40,
    right: 40,
    width: 4,
    height: 100,
  },
  // Image caption
  imageCaption: {
    position: 'absolute',
    bottom: 40,
    left: 40,
    right: 40,
    color: theme.white,
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 1.4,
    textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
  },
  // Website URL
  websiteUrl: {
    position: 'absolute',
    bottom: 20,
    right: 40,
    color: theme.white,
    fontSize: 12,
    opacity: 0.7,
  },
});

// Create Document Component
const CoverPage = () => (
  React.createElement(Document, {}, 
    React.createElement(Page, { size: "A4", style: styles.page },
      React.createElement(View, { style: styles.container },
        // Left Panel (Content section)
        React.createElement(View, { style: styles.leftPanel },
          // Logo
          React.createElement(Image, { 
            src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png",
            style: styles.logo 
          }),
          
          // Main Content
          React.createElement(Text, { style: styles.catalogLabel }, "Product Catalog"),
          React.createElement(Text, { style: styles.title }, "Architectural Staircase Solutions"),
          React.createElement(View, { style: styles.decorativeLine }),
          React.createElement(Text, { style: styles.subtitle }, 
            "Elevating spaces with precision engineering and timeless design"
          ),
          
          // Feature List
          React.createElement(View, { style: styles.featureList },
            // Feature 1
            React.createElement(View, { style: styles.featureItem },
              React.createElement(View, { style: styles.featureDot }),
              React.createElement(Text, { style: styles.featureText }, 
                "Custom design and engineering"
              )
            ),
            // Feature 2
            React.createElement(View, { style: styles.featureItem },
              React.createElement(View, { style: styles.featureDot }),
              React.createElement(Text, { style: styles.featureText }, 
                "Premium materials and finishes"
              )
            ),
            // Feature 3
            React.createElement(View, { style: styles.featureItem },
              React.createElement(View, { style: styles.featureDot }),
              React.createElement(Text, { style: styles.featureText }, 
                "Precision installation"
              )
            ),
            // Feature 4
            React.createElement(View, { style: styles.featureItem },
              React.createElement(View, { style: styles.featureDot }),
              React.createElement(Text, { style: styles.featureText }, 
                "Architectural statement pieces"
              )
            )
          ),
          
          // Year Badge
          React.createElement(View, { style: styles.yearBadge },
            React.createElement(Text, { style: styles.yearText }, "2023")
          )
        ),
        
        // Right Panel (Image section)
        React.createElement(View, { style: styles.rightPanel },
          // Main Image
          React.createElement(Image, { 
            src: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg",
            style: styles.mainImage 
          }),
          
          // Image Overlay
          React.createElement(View, { style: styles.imageOverlay }),
          
          // Decorative Elements
          React.createElement(View, { style: [styles.decorativeElement, styles.topRightDecoration] }),
          React.createElement(View, { style: [styles.decorativeElement, styles.bottomRightDecoration] }),
          
          // Image Caption
          React.createElement(Text, { style: styles.imageCaption }, 
            "Where form meets function in modern architecture"
          ),
          
          // Website URL
          React.createElement(Text, { style: styles.websiteUrl }, "www.miamistairs.com")
        )
      )
    )
  )
);

// Function to create and save the PDF
async function createCoverPage() {
  try {
    // Create output directory if it doesn't exist
    const dir = './output';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Generate PDF
    const outputPath = path.resolve(dir, 'miami-stairs-react-cover.pdf');
    
    ReactPDF.render(
      React.createElement(CoverPage),
      outputPath,
      () => {
        console.log(`Luxury staircase catalog cover with split layout created successfully at ${outputPath}`);
      }
    );
    
    return true;
  } catch (error) {
    console.error('Error creating React-PDF cover page:', error);
    return false;
  }
}

// Run the function
createCoverPage(); 