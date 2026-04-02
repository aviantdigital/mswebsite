"use client"

import React, { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"

export function AnimatedAboutContent() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  // Only render client-side
  if (!mounted) {
    return (
      <>
        <div className="w-full">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-center mb-8 tracking-tight">
            About <span className="text-primary">Miami Stairs</span>
          </h1>
        </div>
        <div className="max-w-4xl mx-auto w-full px-4">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </>
    )
  }
  
  // Determine if we're in light or dark mode
  const isLightMode = theme === 'light' || resolvedTheme === 'light'
  
  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <h1 className={`text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-center mb-8 tracking-tight ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
          About <span className="text-primary">Miami Stairs</span>
        </h1>
      </motion.div>

      {/* Decorative line */}
      <div className="relative w-full mb-16">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto w-full px-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={`prose ${isLightMode ? 'prose-gray' : 'dark:prose-invert'} max-w-none mb-16 relative`}
        >
          {/* Decorative accent */}
          <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary/50 via-primary to-primary/50" />
          
          <h2 className="text-3xl font-heading font-semibold mb-8 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80">
            Pioneering Floating Stair Innovation
          </h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <p className={`text-lg mb-8 leading-relaxed ${isLightMode ? 'text-gray-700' : 'text-gray-200'}`}>
              At <span className="font-semibold text-primary">MIAMISTAIRS.COM</span>, we believe a staircase should be more than just a way to move between floors, it should be a bold architectural centerpiece. 
              Founded on a passion for excellence and design innovation, we specialize in creating stunning, custom-designed floating staircases that appear to defy gravity and transform interiors into works of art.
            </p>

            <div className="relative my-12 overflow-hidden rounded-lg">
              <div className={`absolute inset-0 ${isLightMode ? 'bg-gradient-to-r from-primary/5 via-primary/3 to-transparent' : 'bg-gradient-to-r from-primary/10 via-primary/5 to-transparent'}`} />
              <p className={`text-lg mb-8 leading-relaxed p-6 backdrop-blur-sm ${isLightMode ? 'text-gray-700' : 'text-gray-200'}`}>
                We are proud to be part of a larger family. <span className="font-semibold text-primary">MIAMISTAIRS.COM</span> is a Vitra Mittal company, specializing in the design and distribution of innovative floating staircases across North America. 
                Manufactured by ARCmfg, our floating stair systems are crafted with precision and excellence, creating the illusion of steps suspended in air while serving both retail clients and stair companies seeking premium architectural solutions.
              </p>
            </div>

            <p className={`text-lg mb-8 leading-relaxed ${isLightMode ? 'text-gray-700' : 'text-gray-200'}`}>
              Our team of expert designers, engineers, and craftsmen work with architects, builders, and homeowners to bring visionary floating stair concepts to reality. 
              Every floating staircase we create is a testament to precision engineering, artistic vision, and unparalleled luxury that seamlessly blends form with function.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative separator */}
      <div className="relative h-px w-full my-16">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${isLightMode ? 'bg-white' : 'bg-black'} border-2 border-primary rotate-45`} />
      </div>
    </>
  )
} 