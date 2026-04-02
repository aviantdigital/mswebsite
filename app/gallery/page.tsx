import { Metadata } from "next"
import { GallerySection } from "@/components/gallery-section"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"
import { AbstractBackground } from "@/components/abstract-background"

export const metadata: Metadata = {
  title: "Gallery | Miami Stairs - Portfolio of Custom Staircase Projects",
  description: "View our portfolio of custom stair designs and installations. See how Miami Stairs transforms spaces with beautiful, functional staircases and modern floating stairs.",
  keywords: [
    "Staircase Gallery",
    "Custom Staircase Portfolio",
    "Stair Installation Gallery",
    "Modern Staircase Projects",
    "Floating Staircase Gallery",
    "Luxury Staircase Portfolio",
    "Miami Stairs Projects"
  ],
  openGraph: {
    title: "Gallery | Miami Stairs",
    description: "View our portfolio of custom stair designs and installations. See how Miami Stairs transforms spaces with beautiful, functional staircases and modern floating stairs.",
    url: 'https://miamistairs.com/gallery',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01875.jpg-r61nHMmkwep2fCjBbWqHHItfqfr5JY.jpeg',
        width: 1200,
        height: 630,
        alt: 'Miami Stairs Gallery - Custom Staircase Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gallery | Miami Stairs',
    description: 'View our portfolio of custom stair designs and installations. See how Miami Stairs transforms spaces with beautiful, functional staircases.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01875.jpg-r61nHMmkwep2fCjBbWqHHItfqfr5JY.jpeg'],
  },
  alternates: {
    canonical: 'https://miamistairs.com/gallery',
  },
}

export default function GalleryPage() {
  return (
    <main className="relative flex min-h-screen flex-col">
      {/* Background that covers the entire page */}
      <AbstractBackground className="z-0" />
      
      {/* Content with proper z-index to appear above background */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <SiteHeader />
        
        {/* Hero Section */}
        <div className="relative h-[70vh] w-full overflow-hidden">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01875.jpg-r61nHMmkwep2fCjBbWqHHItfqfr5JY.jpeg"
            alt="Luxury Tower ARC Staircase"
            fill
            className="object-cover"
            priority
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVigAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVigAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx4eHRoaHSQtJyEkMj84OC8xOi4uNTQ6Rjo4NS45OkU9PURYXFxgZ2RkQj5ERWdiZFj/2wBDARUXFx4aHR4eHVhDOEM4WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
            quality={80}
            sizes="100vw"
            fetchPriority="high"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.25)_100%)]" />
            <div className="container relative h-full flex flex-col justify-center items-center text-white px-4">
              <h1 className="text-5xl md:text-6xl lg:text-8xl font-heading font-bold text-center mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
                Our Gallery
              </h1>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mb-8"></div>
              <p className="text-base md:text-lg text-center max-w-xl mx-auto leading-relaxed text-white/80 font-light tracking-wide">
                Where artistry meets architecture. Explore our collection of bespoke staircases that 
                redefine luxury living spaces.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content - removed the gradient background */}
        <div className="relative">
          <GallerySection />
        </div>

        <SiteFooter />
      </div>
    </main>
  )
} 