"use client"

import { useState, useRef, useEffect, memo } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { monoBeamDesigns } from "@/data/designs"
import { DesignCard } from "@/components/design-card"
import { DesignModal } from "@/components/design-modal"
import type { Design } from "@/data/designs"

// We're removing the FluidDesignBackground component since we're now using AbstractBackground

export function DesignsSection() {
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null)

  return (
    <section className="relative py-12 sm:py-12 md:py-16 mt-12 sm:mt-12">
      {/* Content */}
      <div className="container relative space-y-6 sm:space-y-10 px-4 md:px-6 lg:px-8 xl:px-12 max-w-[1800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 sm:space-y-4"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-heading font-bold tracking-tight text-foreground">
            Our <span className="text-primary relative inline-block">
              Mono-Beam
              <motion.span 
                className="absolute -bottom-1 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              />
            </span> Designs
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto font-light tracking-wide leading-relaxed">
            Explore our collection of innovative stair designs, each crafted to blend functionality with aesthetic excellence.
          </p>
        </motion.div>

        {/* Design Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 xl:gap-8">
            {monoBeamDesigns.slice(0, 3).map((design) => (
              <div key={design.title} className="w-full">
                <DesignCard
                  design={design}
                  onViewDetails={(design) => setSelectedDesign(design)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* More designs */}
        <div className="max-w-6xl mx-auto mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 xl:gap-8">
            {monoBeamDesigns.slice(3).map((design) => (
              <div key={design.title} className="w-full">
                <DesignCard
                  design={design}
                  onViewDetails={(design) => setSelectedDesign(design)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal for design details */}
      {selectedDesign && (
        <DesignModal
          design={selectedDesign}
          onClose={() => setSelectedDesign(null)}
          isOpen={selectedDesign !== null}
        />
      )}
    </section>
  )
}

