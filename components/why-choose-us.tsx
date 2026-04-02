"use client"

import React, { useMemo, useRef, useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  HeartHandshake 
} from "lucide-react"

// Add a hook to detect mobile devices
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    // Check on mount
    checkIfMobile()
    
    // Add event listener for window resize
    window.addEventListener('resize', checkIfMobile)
    
    // Clean up
    return () => {
      window.removeEventListener('resize', checkIfMobile)
    }
  }, [])
  
  return isMobile
}

// Replace the animated FluidBackground with a static version
function StaticBackground() {
  const isMobile = useIsMobile()
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Static gradient blobs */}
      <div
        className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-transparent opacity-50"
        style={{
          filter: isMobile ? "blur(40px)" : "blur(60px)",
        }}
      />
      
      <div
        className="absolute top-[30%] -right-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-bl from-primary/15 via-blue-500/10 to-transparent opacity-40"
        style={{
          filter: isMobile ? "blur(30px)" : "blur(50px)",
        }}
      />
      
      <div
        className="absolute bottom-[10%] left-[20%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-blue-500/15 via-primary/10 to-transparent opacity-30"
        style={{
          filter: isMobile ? "blur(40px)" : "blur(70px)",
        }}
      />
      
      {/* Static glow effect */}
      <div
        className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/15 opacity-15"
      />
      
      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10 dark:opacity-10"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), 
                          linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Static SVG shapes - only for desktop */}
      {!isMobile && (
        <div className="absolute inset-0 w-full h-full">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1000 1000"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="opacity-25"
          >
            {/* Static fluid wave */}
            <path
              d="M0,500 C150,400 350,300 500,500 C650,700 850,600 1000,500 L1000,1000 L0,1000 Z"
              fill="url(#fluid-gradient)"
            />
            
            {/* Static fluid blob */}
            <path
              d="M600,200 C700,100 800,300 700,400 C600,500 400,400 500,300 C600,200 500,300 600,200 Z"
              fill="url(#blob-gradient)"
            />
            
            {/* Gradients */}
            <defs>
              <linearGradient id="fluid-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38b6ff" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#38b6ff" stopOpacity="0.05" />
              </linearGradient>
              
              <linearGradient id="blob-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38b6ff" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#ff4992" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}
    </div>
  )
}

// Memoize the StaticBackground component to prevent unnecessary re-renders
const MemoizedStaticBackground = React.memo(StaticBackground)

export function WhyChooseUs() {
  const isMobile = useIsMobile()
  
  const benefits = useMemo(() => [
    {
      icon: ShieldCheck,
      title: "Quality Assurance",
      description: "Every floating staircase we build undergoes rigorous quality checks to ensure safety, durability, and aesthetic excellence."
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "We understand the importance of deadlines and pride ourselves on delivering projects on schedule without compromising quality."
    },
    {
      icon: Sparkles,
      title: "Custom Designs",
      description: "Our team works closely with you to create a floating staircase that perfectly complements your space and reflects your personal style."
    },
    {
      icon: HeartHandshake,
      title: "Exceptional Service",
      description: "From initial consultation to final installation, we provide attentive service and clear communication throughout the process."
    }
  ], [])

  return (
    <section className="w-full pt-24 sm:pt-32 md:pt-40 relative overflow-hidden">
      {/* Static background */}
      <MemoizedStaticBackground />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-16 sm:mb-20 text-center opacity-100">
          <h2 className="text-3xl font-heading font-bold tracking-tight sm:text-4xl md:text-6xl mb-4">
            <span className="text-foreground dark:text-white">Why Choose</span>{" "}
            <span className="text-primary relative inline-block">
              Miami Stairs
              <span 
                className="absolute -bottom-2 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
              />
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground mt-6 text-base sm:text-lg opacity-100 font-light tracking-wide leading-relaxed">
            We combine artistry with engineering precision to create floating staircases that literally elevate your space
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-16 sm:mb-24">
          {benefits.map((benefit, index) => {
            return (
              <div
                key={index}
                className="glass-card flex flex-col items-center text-center group p-6 sm:p-8 rounded-2xl opacity-100 cursor-default"
              >
                <div className="mb-6 sm:mb-8 relative">
                  <div 
                    className="absolute inset-0 rounded-full bg-primary/10 blur-lg group-hover:bg-primary/20 transition-all duration-500"
                  />
                  
                  <div className="relative z-10 rounded-2xl bg-gradient-to-br from-gray-100/80 to-gray-50/60 dark:from-white/10 dark:to-white/[0.03] p-5 backdrop-blur-sm border border-gray-200/50 dark:border-white/10 transition-all duration-500 group-hover:border-primary/20 group-hover:shadow-[0_0_30px_rgba(56,182,255,0.1)]">
                    <benefit.icon className="h-7 w-7 sm:h-8 sm:w-8 text-primary transition-transform duration-500 group-hover:scale-110" />
                  </div>
                </div>
                
                <h3 className="mb-3 sm:mb-4 text-lg sm:text-xl font-heading font-semibold group-hover:text-primary transition-colors duration-500">
                  {benefit.title}
                </h3>
                
                <p className="text-sm sm:text-base text-muted-foreground/80 leading-relaxed font-light">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="text-center px-4 sm:px-6">
          <div
            className="relative my-8 sm:my-12 overflow-hidden rounded-2xl glass-card p-8 sm:p-12 max-w-3xl mx-auto opacity-100"
          >
            <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-primary/8 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-primary/8 blur-3xl pointer-events-none"></div>
            
            <p
              className="text-lg sm:text-2xl mb-8 sm:mb-10 leading-relaxed relative z-10 font-heading font-medium opacity-100 tracking-wide"
            >
              Experience the pinnacle of bespoke floating stair design. Contact us today to bring your vision to life.
            </p>
            <div className="relative z-10 opacity-100">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-primary/10 text-primary dark:bg-primary/15 hover:bg-primary/20 dark:hover:bg-primary/25 transition-all duration-500 px-10 sm:px-12 py-6 text-xs sm:text-sm font-medium tracking-widest uppercase border border-primary/20 hover:border-primary/40 backdrop-blur-sm relative overflow-hidden group cursor-pointer hover:shadow-[0_0_30px_rgba(56,182,255,0.12)]"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-out" />
                  Get Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

