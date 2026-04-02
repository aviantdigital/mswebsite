"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useEffect, memo } from "react"
import { X } from "lucide-react"
import type { Design } from "@/data/designs"

interface DesignModalProps {
  design: Design | null
  onClose: () => void
  isOpen: boolean
}

// Memoize the DesignModal component to prevent unnecessary re-renders
const DesignModal = memo(function DesignModal({ design, onClose, isOpen }: DesignModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
    }
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!design || !isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="relative w-full max-w-6xl max-h-[90vh] m-4 sm:m-6 bg-card border border-border/10 rounded-xl shadow-2xl overflow-hidden"
          style={{ transform: "translateZ(0)" }}
        >
          <button
            onClick={onClose}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-primary/20 text-muted-foreground hover:text-primary transition-all duration-200 z-10 group"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:rotate-90 transition-transform duration-200" />
          </button>
          <div className="h-full overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="relative h-[300px] sm:h-[400px] md:h-[600px] w-full">
                <Image
                  src={design.image}
                  alt={design.title}
                  fill
                  className="object-cover rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={75}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-background/10 to-transparent dark:from-black/40 dark:via-black/15 dark:to-transparent rounded-t-xl md:rounded-l-xl md:rounded-tr-none" />
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="absolute bottom-0 left-0 right-0 p-4 z-[1]"
                >
                  <div className="space-y-2">
                    <h3 id="modal-title" className="text-2xl sm:text-3xl md:text-4xl font-bold bg-background/80 dark:bg-background/60 backdrop-blur-sm py-1 px-3 rounded-md inline-block bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                      {design.title}
                    </h3>
                    <p className="text-base sm:text-lg text-foreground dark:text-white/90 bg-background/60 dark:bg-background/50 backdrop-blur-sm py-1 px-3 rounded-md line-clamp-3">{design.description}</p>
                  </div>
                </motion.div>
              </div>
              <div className="p-4 sm:p-5 md:p-6 space-y-6">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-4"
                >
                  <div className="space-y-3">
                    <h4 className="text-xl font-semibold text-primary flex items-center gap-2">
                      <span className="inline-block w-6 h-[2px] bg-primary"></span>
                      Specifications
                    </h4>
                    <div className="grid gap-3">
                      {Object.entries(design.specs).map(([key, value], index) => (
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + Math.min(index * 0.1, 0.3) }}
                          key={key}
                          className="group flex flex-col sm:flex-row sm:items-center sm:justify-between border border-border/10 rounded-lg p-3 hover:border-primary/20 hover:bg-primary/5 transition-all duration-200"
                        >
                          <span className="font-medium capitalize text-primary/80 text-sm mb-1 sm:mb-0">
                            {key.replace(/([A-Z])/g, " $1")}
                          </span>
                          <span className="text-foreground text-sm font-semibold">{value}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
})

export { DesignModal } 