"use client"

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

// Types
interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
}

interface FloatingOrbProps {
  delay?: number
  scale?: number
  className?: string
}

const images = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg",
    alt: "Modern luxury staircase with floating wooden steps and glass railings - front view",
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx4eHRoaHSQtJyEkMj84OC8xOi4uNTQ6Rjo4NS45OkU9PURYXFxgZ2RkQj5ERWdiZFj/2wBDARUXFx4aHR4eHVhDOEM4WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01866.jpg-C4Pnuqi5cn0trNiPBi2xtQCYSRn1Ai.jpeg",
    alt: "Modern luxury staircase with floating wooden steps - dramatic upward angle",
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx4eHRoaHSQtJyEkMj84OC8xOi4uNTQ6Rjo4NS45OkU9PURYXFxgZ2RkQj5ERWdiZFj/2wBDARUXFx4aHR4eHVhDOEM4WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01875.jpg-r61nHMmkwep2fCjBbWqHHItfqfr5JY.jpeg",
    alt: "Modern luxury staircase with floating wooden steps - top view detail",
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx4eHRoaHSQtJyEkMj84OC8xOi4uNTQ6Rjo4NS45OkU9PURYXFxgZ2RkQj5ERWdiZFj/2wBDARUXFx4aHR4eHVhDOEM4WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
  }
]

// Optimized AnimatedText component with reduced complexity
const AnimatedText = ({ text, className = "", delay = 0 }: AnimatedTextProps) => {
  const words = text.split(" ")
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: delay * 0.3 },
    },
  }
  
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  }
  
  return (
    <motion.span
      style={{ display: "inline-block" }}
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={child}
          style={{ display: "inline-block" }}
          className="mr-2"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}

// Optimized FloatingOrb with reduced animation complexity
const FloatingOrb = ({ delay = 0, scale = 1, className = "" }: FloatingOrbProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0.4, 0.6, 0.4],
        scale: [scale, scale * 1.1, scale],
      }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
      className={cn(
        "absolute rounded-full blur-2xl bg-gradient-to-br from-primary/20 to-primary/5",
        className
      )}
    />
  )
}

export function ParallaxHero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { scrollY } = useScroll()
  const containerRef = useRef(null)
  
  // Optimized parallax transforms with reduced sensitivity
  const bgY = useTransform(scrollY, [0, 800], [0, 100])
  const textY = useTransform(scrollY, [0, 800], [0, 50])
  const orbitY = useTransform(scrollY, [0, 800], [0, -30])
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 6000) // Increased interval for smoother transitions
    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Image Carousel with optimized transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <motion.div style={{ y: bgY }} className="absolute inset-0">
            <Image
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              fill
              sizes="100vw"
              className="object-cover object-center brightness-[0.7]"
              priority
              placeholder="blur"
              blurDataURL={images[currentIndex].blurDataURL}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Optimized Floating Orbs with reduced quantity and complexity */}
      <motion.div style={{ y: orbitY }} className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingOrb 
          delay={0} 
          scale={1.2} 
          className="w-[30vw] h-[30vw] left-[-15vw] top-[-10vh]" 
        />
        <FloatingOrb 
          delay={2} 
          scale={1} 
          className="w-[25vw] h-[25vw] right-[-10vw] top-[20vh]" 
        />
      </motion.div>

      {/* Gradient overlays with refined depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.3)_100%)]" />

      {/* Content with optimized animations */}
      <motion.div 
        style={{ y: textY }}
        className="relative z-10 flex h-full flex-col items-center justify-center space-y-6 text-center text-white px-4"
      >
        <div className="space-y-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="relative"
          >
            <AnimatedText
              text="Where Art Meets"
              className="text-4xl font-heading font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-8xl text-white"
              delay={0.2}
            />
            <AnimatedText
              text="Engineering"
              className="text-4xl font-heading font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-8xl text-primary"
              delay={0.4}
            />
            <motion.div
              className="absolute -bottom-4 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
            />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-[640px] text-base sm:text-lg md:text-xl mx-auto leading-relaxed text-white/80 font-light tracking-wide"
          >
            Crafting architectural masterpieces through innovative mono beam staircases. 
            Each design transforms spaces into statements of luxury and engineering excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.4, 0, 0.2, 1] }}
            className="flex justify-center gap-5 pt-2"
          >
            <motion.a
              href="/designs"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative px-8 py-3 rounded-lg bg-white/[0.07] backdrop-blur-md text-white hover:bg-white/[0.12] transition-all duration-500 text-sm font-medium tracking-widest uppercase border border-white/[0.12] hover:border-primary/30 cursor-pointer"
              tabIndex={0}
              aria-label="Explore staircase designs"
            >
              <span className="relative z-10">Explore Designs</span>
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.a>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative px-8 py-3 rounded-lg bg-primary/15 backdrop-blur-md text-white hover:bg-primary/25 transition-all duration-500 text-sm font-medium tracking-widest uppercase border border-primary/20 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(56,182,255,0.15)] cursor-pointer"
              tabIndex={0}
              aria-label="Contact Miami Stairs"
            >
              <span className="relative z-10">Contact Us</span>
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

