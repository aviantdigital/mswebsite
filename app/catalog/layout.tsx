import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Digital Catalog | Miami Stairs - Browse Our Staircase Collection",
  description: "Explore our comprehensive digital catalog of custom staircase designs. Browse modern floating stairs, glass railings, and luxury stair solutions from Miami Stairs.",
  keywords: [
    "Staircase Catalog",
    "Digital Catalog",
    "Custom Stair Designs",
    "Floating Staircase Catalog",
    "Modern Stair Collection",
    "Luxury Staircase Designs",
    "Miami Stairs Catalog"
  ],
  openGraph: {
    title: "Digital Catalog | Miami Stairs",
    description: "Explore our comprehensive digital catalog of custom staircase designs. Browse modern floating stairs, glass railings, and luxury stair solutions.",
    url: 'https://miamistairs.com/catalog',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg',
        width: 1200,
        height: 630,
        alt: 'Miami Stairs Digital Catalog - Custom Staircase Collection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Catalog | Miami Stairs',
    description: 'Explore our comprehensive digital catalog of custom staircase designs. Browse modern floating stairs, glass railings, and luxury stair solutions.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg'],
  },
  alternates: {
    canonical: 'https://miamistairs.com/catalog',
  },
}

export default function CatalogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
