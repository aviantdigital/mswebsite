const React = require('react');
const ReactPDF = require('@react-pdf/renderer');
const { Document, Page, Text, View, StyleSheet, Image, Font } = ReactPDF;
const fs = require('fs');
const path = require('path');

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

// Register custom fonts
Font.register({
  family: 'Inter',
  src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeAmM.woff2',
});

Font.register({
  family: 'Inter-Bold',
  src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hiJ-Ek-_EeAmM.woff2',
  fontWeight: 'bold',
});

// Define theme colors to match website
const theme = {
  primary: '#0ea5e9', // sky-500
  primaryLight: '#7dd3fc', // sky-300
  primaryDark: '#0369a1', // sky-700
  background: '#ffffff',
  backgroundDark: '#f8fafc', // slate-50
  backgroundAccent: '#f1f5f9', // slate-100
  foreground: '#0f172a', // slate-900
  foregroundMuted: '#64748b', // slate-500
  border: '#e2e8f0', // slate-200
  borderDark: '#cbd5e1', // slate-300
};

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: theme.background,
    padding: 0,
    fontFamily: 'Inter',
  },
  section: {
    padding: 40,
  },
  coverPage: {
    position: 'relative',
    height: '100%',
    backgroundColor: '#000000',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverImageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    opacity: 0.5,
  },
  coverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  coverContent: {
    position: 'relative',
    zIndex: 10,
    padding: 40,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  logo: {
    width: 250,
    marginBottom: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.background,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 20,
    fontFamily: 'Inter',
    color: theme.primaryLight,
    marginBottom: 24,
  },
  tagline: {
    fontSize: 14,
    fontFamily: 'Inter',
    color: theme.background,
    opacity: 0.8,
    marginTop: 16,
    maxWidth: 400,
    textAlign: 'center',
    lineHeight: 1.5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderBottom: `1px solid ${theme.border}`,
  },
  headerLogo: {
    width: 120,
  },
  headerText: {
    fontSize: 10,
    color: theme.foregroundMuted,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.foreground,
    marginBottom: 16,
    position: 'relative',
    paddingBottom: 8,
  },
  sectionTitleUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 60,
    height: 3,
    backgroundColor: theme.primary,
  },
  sectionSubtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.primary,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 11,
    fontFamily: 'Inter',
    color: theme.foregroundMuted,
    lineHeight: 1.6,
    marginBottom: 16,
    textAlign: 'justify',
  },
  designsGrid: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  designCard: {
    width: '48%',
    marginBottom: 30,
    backgroundColor: theme.backgroundAccent,
    borderRadius: 8,
    overflow: 'hidden',
    border: `1px solid ${theme.border}`,
  },
  designImageContainer: {
    position: 'relative',
    height: 180,
  },
  designImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  designImageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  designContent: {
    padding: 16,
  },
  designTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.foreground,
    marginBottom: 8,
  },
  designDescription: {
    fontSize: 10,
    fontFamily: 'Inter',
    color: theme.foregroundMuted,
    marginBottom: 12,
    lineHeight: 1.5,
  },
  specsContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTop: `1px solid ${theme.border}`,
  },
  specTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.foreground,
    marginBottom: 6,
  },
  specRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  specLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.foreground,
    width: 80,
  },
  specValue: {
    fontSize: 9,
    fontFamily: 'Inter',
    color: theme.foregroundMuted,
    flex: 1,
  },
  serviceItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  serviceBullet: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: theme.primary,
    marginRight: 12,
    marginTop: 2,
  },
  serviceContent: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.foreground,
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 10,
    fontFamily: 'Inter',
    color: theme.foregroundMuted,
    lineHeight: 1.5,
  },
  contactPage: {
    backgroundColor: theme.backgroundDark,
    padding: 0,
    height: '100%',
  },
  contactHeader: {
    backgroundColor: theme.primary,
    padding: 40,
    paddingBottom: 60,
  },
  contactHeaderTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.background,
    marginBottom: 8,
    textAlign: 'center',
  },
  contactHeaderSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter',
    color: theme.background,
    opacity: 0.9,
    textAlign: 'center',
  },
  contactContent: {
    margin: '0 40px',
    marginTop: -40,
    backgroundColor: theme.background,
    borderRadius: 8,
    padding: 30,
  },
  contactSection: {
    marginBottom: 30,
  },
  contactSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.foreground,
    marginBottom: 16,
    paddingBottom: 8,
    borderBottom: `1px solid ${theme.border}`,
  },
  contactRow: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
  },
  contactLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.foreground,
    width: 80,
  },
  contactValue: {
    fontSize: 11,
    fontFamily: 'Inter',
    color: theme.foregroundMuted,
    flex: 1,
  },
  contactHighlight: {
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    color: theme.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  contactText: {
    fontSize: 11,
    fontFamily: 'Inter',
    color: theme.foregroundMuted,
    lineHeight: 1.6,
    textAlign: 'center',
    marginBottom: 24,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTop: `1px solid ${theme.border}`,
  },
  footerText: {
    fontSize: 8,
    color: theme.foregroundMuted,
    fontFamily: 'Inter',
  },
  pageNumber: {
    fontSize: 9,
    color: theme.foregroundMuted,
    fontFamily: 'Inter',
  },
});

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

// Create Document Component
const StairsCatalog = () => (
  <Document>
    {/* Cover Page */}
    <Page size="A4" style={styles.page}>
      <View style={styles.coverPage}>
        <View style={styles.coverImageContainer}>
          <Image 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Modern%20ARC.jpg-vT8fgUtz9YNm8TH7Fg5tOM2MqkCLwx.jpeg" 
            style={styles.coverImage} 
          />
          <View style={styles.coverOverlay} />
        </View>
        <View style={styles.coverContent}>
          <Image 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png" 
            style={styles.logo} 
          />
          <Text style={styles.title}>PRODUCT CATALOG</Text>
          <Text style={styles.subtitle}>Modern Luxury Staircases</Text>
          <Text style={styles.tagline}>
            Elevating spaces with innovative design and exceptional craftsmanship
          </Text>
        </View>
      </View>
    </Page>

    {/* Introduction Page */}
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Image 
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png" 
          style={styles.headerLogo} 
        />
        <Text style={styles.headerText}>Product Catalog 2023</Text>
      </View>
      
      <View style={styles.section}>
        <View>
          <Text style={styles.sectionTitle}>
            About Miami Stairs
          </Text>
          <View style={styles.sectionTitleUnderline} />
          <Text style={styles.sectionSubtitle}>Crafting Architectural Excellence</Text>
        </View>
        
        <Text style={styles.paragraph}>
          Welcome to Miami Stairs, where we combine artistry with engineering precision to create staircases that elevate your space. 
          We are South Florida's premier provider of custom staircase design and installation services, specializing in modern, 
          luxury staircases that become the centerpiece of any home or commercial space.
        </Text>
        
        <Text style={styles.paragraph}>
          Our team of skilled designers and craftsmen work closely with clients to create bespoke staircase solutions that 
          perfectly complement their architectural vision and lifestyle needs. From sleek mono-beam designs to elegant 
          floating staircases, we offer a wide range of options to suit any aesthetic preference.
        </Text>
        
        <Text style={styles.paragraph}>
          At Miami Stairs, we pride ourselves on our attention to detail, commitment to quality, and dedication to customer 
          satisfaction. Every staircase we create is built to the highest standards of craftsmanship and designed to stand 
          the test of time.
        </Text>
        
        <View style={{ marginTop: 30 }}>
          <Text style={styles.sectionTitle}>
            Our Services
          </Text>
          <View style={styles.sectionTitleUnderline} />
          <Text style={styles.sectionSubtitle}>Comprehensive Staircase Solutions</Text>
        </View>
        
        {services.map((service, index) => (
          <View key={index} style={styles.serviceItem}>
            <View style={styles.serviceBullet} />
            <View style={styles.serviceContent}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceDescription}>{service.description}</Text>
            </View>
          </View>
        ))}
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Miami Stairs © 2023 | All Rights Reserved</Text>
        <Text style={styles.pageNumber}>1</Text>
      </View>
    </Page>

    {/* Mono-Beam Designs Page */}
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Image 
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png" 
          style={styles.headerLogo} 
        />
        <Text style={styles.headerText}>Product Catalog 2023</Text>
      </View>
      
      <View style={styles.section}>
        <View>
          <Text style={styles.sectionTitle}>
            Mono-Beam Designs
          </Text>
          <View style={styles.sectionTitleUnderline} />
          <Text style={styles.sectionSubtitle}>Contemporary Elegance</Text>
        </View>
        
        <Text style={styles.paragraph}>
          Our mono-beam staircase designs combine structural integrity with minimalist aesthetics. These staircases feature a 
          single central support beam, creating a sleek, contemporary look that maximizes visual space and light flow. Each design 
          can be customized with various materials, finishes, and railing options to perfectly complement your space.
        </Text>
        
        <View style={styles.designsGrid}>
          {monoBeamDesigns.slice(0, 4).map((design, index) => (
            <View key={index} style={styles.designCard}>
              <View style={styles.designImageContainer}>
                <Image src={design.image} style={styles.designImage} />
                <View style={styles.designImageOverlay} />
              </View>
              <View style={styles.designContent}>
                <Text style={styles.designTitle}>{design.title}</Text>
                <Text style={styles.designDescription}>{design.description}</Text>
                
                <View style={styles.specsContainer}>
                  <Text style={styles.specTitle}>Specifications</Text>
                  <View style={styles.specRow}>
                    <Text style={styles.specLabel}>Material:</Text>
                    <Text style={styles.specValue}>{design.specs.material}</Text>
                  </View>
                  <View style={styles.specRow}>
                    <Text style={styles.specLabel}>Finish:</Text>
                    <Text style={styles.specValue}>{design.specs.finish}</Text>
                  </View>
                  <View style={styles.specRow}>
                    <Text style={styles.specLabel}>Tread Material:</Text>
                    <Text style={styles.specValue}>{design.specs.treadMaterial}</Text>
                  </View>
                  <View style={styles.specRow}>
                    <Text style={styles.specLabel}>Railing:</Text>
                    <Text style={styles.specValue}>{design.specs.railing}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Miami Stairs © 2023 | All Rights Reserved</Text>
        <Text style={styles.pageNumber}>2</Text>
      </View>
    </Page>

    {/* More Mono-Beam Designs Page (if needed) */}
    {monoBeamDesigns.length > 4 && (
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Image 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png" 
            style={styles.headerLogo} 
          />
          <Text style={styles.headerText}>Product Catalog 2023</Text>
        </View>
        
        <View style={styles.section}>
          <View>
            <Text style={styles.sectionTitle}>
              Mono-Beam Designs
            </Text>
            <View style={styles.sectionTitleUnderline} />
            <Text style={styles.sectionSubtitle}>Continued</Text>
          </View>
          
          <View style={styles.designsGrid}>
            {monoBeamDesigns.slice(4).map((design, index) => (
              <View key={index} style={styles.designCard}>
                <View style={styles.designImageContainer}>
                  <Image src={design.image} style={styles.designImage} />
                  <View style={styles.designImageOverlay} />
                </View>
                <View style={styles.designContent}>
                  <Text style={styles.designTitle}>{design.title}</Text>
                  <Text style={styles.designDescription}>{design.description}</Text>
                  
                  <View style={styles.specsContainer}>
                    <Text style={styles.specTitle}>Specifications</Text>
                    <View style={styles.specRow}>
                      <Text style={styles.specLabel}>Material:</Text>
                      <Text style={styles.specValue}>{design.specs.material}</Text>
                    </View>
                    <View style={styles.specRow}>
                      <Text style={styles.specLabel}>Finish:</Text>
                      <Text style={styles.specValue}>{design.specs.finish}</Text>
                    </View>
                    <View style={styles.specRow}>
                      <Text style={styles.specLabel}>Tread Material:</Text>
                      <Text style={styles.specValue}>{design.specs.treadMaterial}</Text>
                    </View>
                    <View style={styles.specRow}>
                      <Text style={styles.specLabel}>Railing:</Text>
                      <Text style={styles.specValue}>{design.specs.railing}</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>Miami Stairs © 2023 | All Rights Reserved</Text>
          <Text style={styles.pageNumber}>3</Text>
        </View>
      </Page>
    )}

    {/* Contact Page */}
    <Page size="A4" style={styles.page}>
      <View style={styles.contactPage}>
        <View style={styles.contactHeader}>
          <Text style={styles.contactHeaderTitle}>Get In Touch</Text>
          <Text style={styles.contactHeaderSubtitle}>Let's create your dream staircase together</Text>
        </View>
        
        <View style={styles.contactContent}>
          <View style={styles.contactSection}>
            <Text style={styles.contactSectionTitle}>Contact Information</Text>
            
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Address:</Text>
              <Text style={styles.contactValue}>123 Design Avenue, Miami, FL 33101</Text>
            </View>
            
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Phone:</Text>
              <Text style={styles.contactValue}>(305) 555-1234</Text>
            </View>
            
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Email:</Text>
              <Text style={styles.contactValue}>info@miamisstairs.com</Text>
            </View>
            
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Website:</Text>
              <Text style={styles.contactValue}>www.miamisstairs.com</Text>
            </View>
          </View>
          
          <View style={styles.contactSection}>
            <Text style={styles.contactSectionTitle}>Hours of Operation</Text>
            
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Mon - Fri:</Text>
              <Text style={styles.contactValue}>9:00 AM - 6:00 PM</Text>
            </View>
            
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Saturday:</Text>
              <Text style={styles.contactValue}>10:00 AM - 4:00 PM</Text>
            </View>
            
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Sunday:</Text>
              <Text style={styles.contactValue}>Closed</Text>
            </View>
          </View>
          
          <View style={{ marginTop: 20, alignItems: 'center' }}>
            <Text style={styles.contactHighlight}>Schedule Your Consultation Today</Text>
            <Text style={styles.contactText}>
              Our team of experts is ready to help you create the perfect staircase for your space.
              Contact us to discuss your project requirements and schedule a consultation.
            </Text>
            
            <Image 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png" 
              style={{ width: 150, marginTop: 20 }} 
            />
          </View>
        </View>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Miami Stairs © 2023 | All Rights Reserved</Text>
        <Text style={styles.pageNumber}>{monoBeamDesigns.length > 4 ? '4' : '3'}</Text>
      </View>
    </Page>
  </Document>
);

// Generate PDF
ReactPDF.render(
  React.createElement(StairsCatalog),
  path.join(__dirname, '../output/miami-stairs-catalog.pdf')
);

console.log('PDF catalog created successfully at output/miami-stairs-catalog.pdf'); 