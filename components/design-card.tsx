"use client"

import { motion, useInView, useAnimation } from "framer-motion"
import Image from "next/image"
import { useRef, useEffect, memo } from "react"
import { Button } from "@/components/ui/button"
import type { Design } from "@/data/designs"

interface DesignCardProps {
  design: Design
  onViewDetails: (design: Design) => void
}

// Memoize the DesignCard component to prevent unnecessary re-renders
const DesignCard = memo(function DesignCard({ design, onViewDetails }: DesignCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  return (
    <motion.div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] cursor-pointer bg-card border border-gray-200/60 dark:border-white/[0.06] h-full transform-gpu"
      onClick={() => onViewDetails(design)}
      whileHover={{ scale: 1.02 }}
      style={{ willChange: "transform", transform: "translateZ(0)" }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onViewDetails(design)
        }
      }}
      aria-label={`View details for ${design.title}`}
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div className="relative w-full h-full transform transition-transform duration-500 group-hover:scale-110">
          <Image
            src={design.image}
            alt={design.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            quality={75}
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-background/40 via-background/15 to-transparent dark:from-background/60 dark:via-background/25 dark:to-transparent"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
      <div className="relative h-[280px] sm:h-[320px] md:h-[360px] lg:h-[380px] xl:h-[400px]" aria-hidden="true" />
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-3 transform z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col space-y-1.5">
          <h3 className="text-lg font-heading font-semibold tracking-tight text-primary bg-background/80 dark:bg-background/70 backdrop-blur-xl py-1.5 px-3 rounded-lg inline-block max-w-fit">{design.title}</h3>
          
          <div className="flex items-center justify-between">
            <p className="text-sm text-foreground/90 dark:text-white/90 line-clamp-1 bg-background/60 dark:bg-background/50 backdrop-blur-xl py-1.5 px-3 rounded-lg flex-1 mr-2 font-light">{design.description}</p>
            
            <Button
              variant="outline"
              size="sm"
              className="bg-background/80 dark:bg-background/70 text-primary hover:bg-primary/15 border-primary/15 hover:border-primary/30 backdrop-blur-xl whitespace-nowrap transition-all duration-400 text-xs tracking-wider uppercase cursor-pointer"
              onClick={(e) => {
                e.stopPropagation()
                onViewDetails(design)
              }}
            >
              Details
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
})

export { DesignCard } 