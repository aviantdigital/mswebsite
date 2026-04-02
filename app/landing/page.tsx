"use client"

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AbstractBackground } from "@/components/abstract-background"
import { ScrollToTop } from "@/components/scroll-to-top"
import { 
  Star, 
  Shield, 
  Clock, 
  CheckCircle, 
  Phone, 
  Mail, 
  MapPin,
  ArrowRight,
  Award,
  Users,
  Zap,
  Quote,
  User
} from "lucide-react"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"

// AnimatedText component matching your site's style
interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
}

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

// FloatingOrb component matching your site's style
interface FloatingOrbProps {
  delay?: number
  scale?: number
  className?: string
}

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
      className={`absolute rounded-full blur-2xl bg-gradient-to-br from-primary/20 to-primary/5 ${className}`}
    />
  )
}

// Hero images matching your site
const heroImages = [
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

// Testimonials matching your site's style
const testimonials = [
  {
    name: "Pamela Chimenti",
    role: "Homeowner",
    image: "/images/testimonials/testimonial-1.jpg",
    fallbackImage: "https://i.pravatar.cc/100?img=1",
    content: "We hired Miami Stairs and their team to install a staircase in our new home, and they did an exceptional job! The craftsmanship is top-notch, and the design perfectly complements our space. The team was professional, efficient, and easy to work with. Highly recommend!!!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Interior Designer",
    image: "/images/testimonials/testimonial-2.jpg",
    fallbackImage: "https://i.pravatar.cc/100?img=2",
    content: "As an interior designer, I've worked with many contractors, but Miami Stairs stands out. Their team is professional, creative, and always delivers on time.",
    rating: 5,
  },
  {
    name: "Devin Donnelly",
    role: "Homeowner",
    image: "/images/testimonials/testimonial-3.jpg",
    fallbackImage: "https://i.pravatar.cc/100?img=3",
    content: "Amazing service! Everything was done and complete in a timely manner, and their professionalism is outstanding! I would highly recommend these guys 👍",
    rating: 5,
  },
]

// Benefits matching your site's style
const benefits = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Every floating staircase we build undergoes rigorous quality checks to ensure safety, durability, and aesthetic excellence."
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "We understand the importance of deadlines and pride ourselves on delivering projects on schedule without compromising quality."
  },
  {
    icon: Award,
    title: "Custom Designs",
    description: "Our team works closely with you to create a floating staircase that perfectly complements your space and reflects your personal style."
  },
  {
    icon: Users,
    title: "Exceptional Service",
    description: "From initial consultation to final installation, we provide attentive service and clear communication throughout the process."
  }
]

// Hero Section Component matching your site's style
function LandingHero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { scrollY } = useScroll()
  const containerRef = useRef(null)
  
  // Optimized parallax transforms with reduced sensitivity
  const bgY = useTransform(scrollY, [0, 800], [0, 100])
  const textY = useTransform(scrollY, [0, 800], [0, 50])
  const orbitY = useTransform(scrollY, [0, 800], [0, -30])
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 6000)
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
              src={heroImages[currentIndex].src}
              alt={heroImages[currentIndex].alt}
              fill
              sizes="100vw"
              className="object-cover object-center brightness-[0.7]"
              priority
              placeholder="blur"
              blurDataURL={heroImages[currentIndex].blurDataURL}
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

      {/* Optimized gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

      {/* Content with optimized animations */}
      <motion.div 
        style={{ y: textY }}
        className="relative z-10 flex h-full flex-col items-center justify-center space-y-6 text-center text-white px-4"
      >
        <div className="space-y-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <AnimatedText
              text="Transform Your"
              className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-white"
              delay={0.2}
            />
            <AnimatedText
              text="Home with Luxury"
              className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary"
              delay={0.4}
            />
            <AnimatedText
              text="Floating Staircases"
              className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-white"
              delay={0.6}
            />
            <motion.div
              className="absolute -bottom-4 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-[700px] text-lg sm:text-xl mx-auto leading-relaxed text-white/90"
          >
            Miami's premier staircase specialists. Custom-designed, expertly crafted, 
            and installed with precision. <strong>Free consultation + 10% off installation.</strong>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex justify-center gap-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-2 bg-[#38b6ff]/20 text-[#38b6ff] hover:bg-[#38b6ff]/30 transition-colors text-base font-semibold border-2 border-[#38b6ff]/20"
            >
              Get Free Quote
            </motion.a>
            <motion.a
              href="/gallery"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-2 bg-white/10 text-white hover:bg-white/20 transition-colors text-base font-semibold border-2 border-white/20"
            >
              View Our Work
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Video Section - Featured MiamiStairs Lead Gen Video
function LandingVideo() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])


  return (
    <section ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            See Our Work in Action
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Watch how we transform spaces with our signature floating staircases. 
            From design to installation, see the Miami Stairs difference.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden group">
            <div className="relative w-full max-w-sm mx-auto" style={{ aspectRatio: '9/16' }}>
              <video
                ref={videoRef}
                controls
                poster="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg"
                className="absolute inset-0 w-full h-full object-cover"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onClick={() => {
                  if (videoRef.current) {
                    if (videoRef.current.paused) {
                      videoRef.current.play()
                    } else {
                      videoRef.current.pause()
                    }
                  }
                }}
              >
              <source src="/videos/MiamiStairs Lead Gen June 2025.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
              
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Benefits Section matching your site's style
function LandingBenefits() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) return null
  
  const isLightMode = theme === 'light' || resolvedTheme === 'light'

  return (
    <section className="w-full pt-24 sm:pt-32 md:pt-40 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            <span className="text-foreground dark:text-white">Why Choose</span>{" "}
            <span className="text-primary relative inline-block">
              Miami Stairs
              <span 
                className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-primary/30 via-primary/80 to-primary/30"
              />
              <span 
                className="absolute -bottom-2 left-0 w-full h-[3px] bg-primary/20 blur-sm"
              />
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4 text-base sm:text-lg">
            We combine artistry with engineering precision to create floating staircases that literally elevate your space
          </p>
        </motion.div>

        <div className="grid gap-8 sm:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-16 sm:mb-24">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group px-4"
            >
              <div className="mb-6 sm:mb-8 relative">
                <div className="absolute inset-0 rounded-full bg-primary/15 blur-md" />
                <div className="absolute inset-0 rounded-full bg-blue-500/5 blur-md" />
                <div className="relative z-10 rounded-full bg-gradient-to-br from-white/10 to-white/5 p-5 backdrop-blur-sm border border-white/15 shadow-lg transition-all duration-300 group-hover:shadow-primary/20 group-hover:border-primary/30 group-hover:from-white/15">
                  <benefit.icon className="h-7 w-7 sm:h-9 sm:w-9 text-primary drop-shadow-[0_0_5px_rgba(var(--primary-rgb),0.3)]" />
                </div>
              </div>
              
              <h3 className="mb-3 sm:mb-4 text-lg sm:text-xl font-semibold group-hover:text-primary transition-colors duration-300">
                {benefit.title}
              </h3>
              
              <p className="text-sm sm:text-base text-muted-foreground/90 leading-relaxed">
                {benefit.description}
              </p>
              
              <div className="w-[70%] h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent mt-4" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center px-4 sm:px-6"
        >
          <div className="relative my-8 sm:my-12 overflow-hidden rounded-xl bg-gradient-to-r from-primary/10 via-primary/15 to-primary/10 p-8 sm:p-10 backdrop-blur-sm max-w-3xl mx-auto border border-white/15 shadow-md">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-50"></div>
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-primary/10 blur-3xl"></div>
            
            <p className="text-base sm:text-xl mb-8 sm:mb-10 leading-relaxed relative z-10 font-medium">
              Experience the pinnacle of bespoke floating stair design. Contact us today to bring your vision to life.
            </p>
            <div className="relative z-10">
              <Link href="#contact">
                <Button 
                  size="lg" 
                  className="bg-primary text-white dark:bg-primary/30 hover:bg-primary/90 dark:hover:bg-primary/50 transition-all duration-300 px-8 sm:px-10 py-6 text-base sm:text-lg font-semibold border border-primary/50 shadow-md hover:shadow-primary/20 relative overflow-hidden group"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  Get Quote
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Testimonials Section matching your site's style
function LandingTestimonials() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) return null
  
  const isLightMode = theme === 'light' || resolvedTheme === 'light'

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="container px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-primary to-primary/40 rounded-full"></div>
        </motion.div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.1, 0.3) }}
              viewport={{ once: true, margin: "-100px" }}
              className={`group relative ${isLightMode ? 'bg-white/80' : 'bg-black/40'} backdrop-blur-sm rounded-xl p-6 ${isLightMode ? 'border border-gray-200' : 'border border-primary/10'} shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 transform-gpu`}
              style={{ willChange: "transform", transform: "translateZ(0)" }}
            >
              <div className="absolute -top-3 -left-3 p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                <Quote className="h-5 w-5 text-primary" />
              </div>
              
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                <div className="absolute transform rotate-45 bg-gradient-to-r from-primary/10 to-primary/5 w-20 h-6 -top-3 -right-3"></div>
              </div>
              
              <div className="flex items-center mb-6 relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary blur-[2px] opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name}'s profile picture`}
                    width={60}
                    height={60}
                    className={`rounded-full relative border-2 ${isLightMode ? 'border-gray-200' : 'border-black'}`}
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                </div>
                <div className="ml-4">
                  <h3 className={`font-semibold text-lg ${isLightMode ? 'text-gray-800' : 'text-white'} group-hover:text-primary transition-colors duration-300`}>{testimonial.name}</h3>
                  <p className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-gray-300'}`}>{testimonial.role}</p>
                </div>
              </div>
              
              <div className="relative mb-6">
                <p className={`${isLightMode ? 'text-gray-700' : 'text-gray-300'} leading-relaxed group-hover:${isLightMode ? 'text-gray-900' : 'text-white'} transition-colors duration-300`}>
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className="flex items-center">
                <div className="flex mr-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="h-5 w-5 text-secondary fill-secondary group-hover:scale-110 transition-transform duration-300" 
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
                <span className={`text-sm ${isLightMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  {testimonial.rating}.0
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Showcase Section with WhatsApp Image
function LandingShowcase() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) return null
  
  const isLightMode = theme === 'light' || resolvedTheme === 'light'

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Signature Work
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Experience the elegance and craftsmanship that defines Miami Stairs. 
            Every project is a masterpiece of modern design and engineering.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/WhatsApp Image 2025-09-19 at 14.54.23_88cb4151.jpg"
              alt="Miami Stairs - Modern Floating Staircase with Glass Railings"
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
            
            {/* Overlay with project details */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <div className="max-w-2xl">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Modern Floating Staircase
                </h3>
                <p className="text-white/90 text-lg">
                  Custom-designed floating staircase with integrated LED lighting, 
                  glass railings, and premium materials.
                </p>
                <div className="flex items-center mt-4 space-x-6">
                  <div className="flex items-center text-white/80">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span>LED Lighting</span>
                  </div>
                  <div className="flex items-center text-white/80">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span>Glass Railings</span>
                  </div>
                  <div className="flex items-center text-white/80">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span>Premium Materials</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Contact Form Section - Optimized for Light & Dark Mode
function LandingContact() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectStage: "",
    projectType: "",
    projectCity: "",
    message: ""
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isLightMode = theme === 'light' || resolvedTheme === 'light'

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      // Send form data to API
      const response = await fetch('/api/landing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      // Redirect to success page on successful submission
      window.location.href = '/success'
      
    } catch (error) {
      console.error('Form submission error:', error);
      alert('There was an error submitting your request. Please try again.');
    }
  }

  return (
    <section id="contact" className={`py-20 ${isLightMode ? 'bg-slate-50' : 'bg-slate-900'}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
              Get Your Free Quote Today
            </h2>
            <p className={`text-xl ${isLightMode ? 'text-gray-600' : 'text-gray-300'}`}>
              Tell us about your project and we'll provide a detailed estimate within 24 hours.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className={`p-8 ${isLightMode ? 'bg-white border-gray-200' : 'bg-slate-800 border-slate-700'}`}>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
                        Full Name *
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className={`w-full ${isLightMode ? 'bg-white border-gray-300' : 'bg-slate-700 border-slate-600 text-white'}`}
                      />
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
                        Email *
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className={`w-full ${isLightMode ? 'bg-white border-gray-300' : 'bg-slate-700 border-slate-600 text-white'}`}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
                      Phone Number *
                    </label>
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className={`w-full ${isLightMode ? 'bg-white border-gray-300' : 'bg-slate-700 border-slate-600 text-white'}`}
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
                        Stage of Your Project?
                      </label>
                      <select
                        name="projectStage"
                        value={formData.projectStage}
                        onChange={handleInputChange}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                          isLightMode 
                            ? 'bg-white border-gray-300 text-gray-900' 
                            : 'bg-slate-700 border-slate-600 text-white'
                        }`}
                      >
                        <option value="">Select Stage</option>
                        <option value="design">Design</option>
                        <option value="demo-foundation">Demo/Foundation</option>
                        <option value="framing">Framing</option>
                        <option value="rough-ins">Rough-Ins</option>
                        <option value="finishing">Finishing</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
                        What Type of Project?
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                          isLightMode 
                            ? 'bg-white border-gray-300 text-gray-900' 
                            : 'bg-slate-700 border-slate-600 text-white'
                        }`}
                      >
                        <option value="">Select Type</option>
                        <option value="new-build">New Build</option>
                        <option value="renovation">Renovation</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
                      What City is your Project In?
                    </label>
                    <Input
                      name="projectCity"
                      value={formData.projectCity}
                      onChange={handleInputChange}
                      placeholder="Enter city name"
                      className={`w-full ${isLightMode ? 'bg-white border-gray-300' : 'bg-slate-700 border-slate-600 text-white'}`}
                    />
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
                      Project Details
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your vision, space requirements, and any specific preferences..."
                      rows={4}
                      className={`w-full ${isLightMode ? 'bg-white border-gray-300' : 'bg-slate-700 border-slate-600 text-white'}`}
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-primary hover:bg-primary/90 text-white py-4 text-lg font-semibold rounded-lg"
                  >
                    Get My Free Quote
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className={`text-2xl font-bold mb-6 ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
                  Why Choose Us?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className={isLightMode ? 'text-gray-700' : 'text-gray-300'}>Same-day estimates available</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className={isLightMode ? 'text-gray-700' : 'text-gray-300'}>Licensed and insured professionals</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className={isLightMode ? 'text-gray-700' : 'text-gray-300'}>Premium materials & craftsmanship</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className={isLightMode ? 'text-gray-700' : 'text-gray-300'}>Fast, clean installation process</span>
                  </li>
                </ul>
              </div>

              <div className={`rounded-lg p-6 ${isLightMode ? 'bg-primary/10' : 'bg-primary/20'}`}>
                <h4 className={`text-lg font-semibold mb-4 ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
                  Contact Information
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-primary mr-3" />
                    <span className={isLightMode ? 'text-gray-700' : 'text-gray-300'}>(305) 507-8886</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-primary mr-3" />
                    <span className={isLightMode ? 'text-gray-700' : 'text-gray-300'}>info@miamistairs.com</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-primary mr-3" />
                    <span className={isLightMode ? 'text-gray-700' : 'text-gray-300'}>Miami, FL - Serving All US States</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg p-6">
                <h4 className="text-lg font-semibold mb-2">
                  Ready to Get Started?
                </h4>
                <p className="text-white/90 mb-4">
                  Call us now for immediate assistance or schedule your free consultation online.
                </p>
                <Button 
                  className="bg-white text-primary hover:bg-gray-100 font-semibold px-6 py-3 text-base border-0 shadow-lg"
                >
                  Call (305) 507-8886
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />
      
      <div className="relative z-20">
        <LandingHero />
      </div>
      
      <LandingVideo />
      
      <LandingShowcase />
      
      <div className="relative">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <AbstractBackground className="!absolute" />
          </div>
        </div>
        
        <div className="relative z-10">
          <LandingContact />
          <SiteFooter />
        </div>
      </div>
      
      <ScrollToTop />
    </main>
  )
}
