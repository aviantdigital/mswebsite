"use client"

import React, { useState, useCallback, memo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ZoomIn, ZoomOut, RotateCw } from "lucide-react"

interface ImageLightboxProps {
  src: string
  alt: string
  onClose: () => void
}

function ImageLightboxComponent({ src, alt, onClose }: ImageLightboxProps) {
  const [scale, setScale] = useState(1)
  const [rotation, setRotation] = useState(0)

  const handleZoomIn = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setScale(prev => Math.min(prev + 0.5, 3))
  }, [])

  const handleZoomOut = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setScale(prev => Math.max(prev - 0.5, 0.5))
  }, [])

  const handleRotate = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setRotation(prev => prev + 90)
  }, [])

  // Memoize animation variants
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  }

  const containerVariants = {
    hidden: { scale: 0.9 },
    visible: { scale: 1 },
    exit: { scale: 0.9 }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={overlayVariants}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
        onClick={onClose}
      >
        {/* Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
          <button
            onClick={handleZoomIn}
            className="p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Zoom in"
          >
            <ZoomIn className="h-5 w-5" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Zoom out"
          >
            <ZoomOut className="h-5 w-5" />
          </button>
          <button
            onClick={handleRotate}
            className="p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Rotate image"
          >
            <RotateCw className="h-5 w-5" />
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image Container */}
        <motion.div
          variants={containerVariants}
          className="relative w-[95vw] h-[90vh] max-w-[1800px]"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.div
            className="w-full h-full relative"
            animate={{
              scale: scale,
              rotate: rotation
            }}
            transition={{ 
              type: "spring", 
              stiffness: 200, 
              damping: 20,
              willChange: "transform" 
            }}
          >
            <Image
              src={src || "/placeholder.svg"}
              alt={alt}
              fill
              className="object-contain"
              quality={85}
              sizes="(max-width: 768px) 95vw, 90vw"
              priority
            />
          </motion.div>
        </motion.div>

        {/* Image Caption */}
        <div className="absolute bottom-4 left-0 right-0 text-center px-4">
          <p className="text-white/90 text-sm sm:text-base backdrop-blur-sm bg-black/30 p-2 rounded-lg inline-block">
            {alt}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

// Export memoized component
export const ImageLightbox = memo(ImageLightboxComponent)

