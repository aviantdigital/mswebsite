"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { AbstractBackground } from "@/components/abstract-background"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  Minimize, 
  Download,
  Grid3X3,
  X,
  RotateCcw,
  Home
} from "lucide-react"
import { cn } from "@/lib/utils"

// Generate catalog pages data
const catalogPages = Array.from({ length: 13 }, (_, i) => ({
  id: i + 1,
  src: `/images/Catalog/${i + 1}.png`,
  alt: `Catalog Page ${i + 1}`,
  title: `Page ${i + 1}`
}))

export default function CatalogPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showThumbnails, setShowThumbnails] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [isLoading, setIsLoading] = useState(false)
  const [preloadedImages, setPreloadedImages] = useState<Set<number>>(new Set())
  const [isFlipping, setIsFlipping] = useState(false)
  const [flipDirection, setFlipDirection] = useState<'forward' | 'backward'>('forward')
  const [nextPage, setNextPage] = useState<number | null>(null)
  
  const imageRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Preload adjacent images for smooth navigation
  const preloadImage = useCallback((pageNum: number) => {
    if (preloadedImages.has(pageNum)) return
    
    const img = new window.Image()
    img.src = `/images/Catalog/${pageNum}.png`
    img.onload = () => {
      setPreloadedImages(prev => new Set([...prev, pageNum]))
    }
  }, [preloadedImages])

  // Preload current and adjacent images
  useEffect(() => {
    const toPreload = [currentPage - 1, currentPage, currentPage + 1].filter(
      page => page >= 1 && page <= catalogPages.length
    )
    toPreload.forEach(preloadImage)
  }, [currentPage, preloadImage])

  // Navigation functions with realistic page flip animation
  const handleNextPage = useCallback(() => {
    if (currentPage < catalogPages.length && !isFlipping) {
      const targetPage = currentPage + 1
      setNextPage(targetPage)
      setIsFlipping(true)
      setFlipDirection('forward')
      resetView()
      
      setTimeout(() => {
        setCurrentPage(targetPage)
        setTimeout(() => {
          setIsFlipping(false)
          setNextPage(null)
        }, 200)
      }, 600)
    }
  }, [currentPage, isFlipping])

  const handlePrevPage = useCallback(() => {
    if (currentPage > 1 && !isFlipping) {
      const targetPage = currentPage - 1
      setNextPage(targetPage)
      setIsFlipping(true)
      setFlipDirection('backward')
      resetView()
      
      setTimeout(() => {
        setCurrentPage(targetPage)
        setTimeout(() => {
          setIsFlipping(false)
          setNextPage(null)
        }, 200)
      }, 600)
    }
  }, [currentPage, isFlipping])

  const handlePageSelect = useCallback((pageNum: number) => {
    if (!isFlipping && pageNum !== currentPage) {
      setNextPage(pageNum)
      setIsFlipping(true)
      setFlipDirection(pageNum > currentPage ? 'forward' : 'backward')
      setShowThumbnails(false)
      resetView()
      
      setTimeout(() => {
        setCurrentPage(pageNum)
        setTimeout(() => {
          setIsFlipping(false)
          setNextPage(null)
        }, 200)
      }, 600)
    }
  }, [currentPage, isFlipping])

  // View control functions
  const resetView = useCallback(() => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
  }, [])

  const handleZoomIn = useCallback(() => {
    setZoom(prev => Math.min(prev * 1.5, 4))
  }, [])

  const handleZoomOut = useCallback(() => {
    setZoom(prev => Math.max(prev / 1.5, 0.5))
  }, [])

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(prev => !prev)
    resetView()
  }, [resetView])

  // Mouse/Touch event handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true)
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
    }
  }, [zoom, position])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }, [isDragging, dragStart, zoom])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (showThumbnails) return
      
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          handlePrevPage()
          break
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          handleNextPage()
          break
        case 'Escape':
          e.preventDefault()
          if (isFullscreen) {
            setIsFullscreen(false)
          } else if (zoom > 1) {
            resetView()
          }
          break
        case '+':
        case '=':
          e.preventDefault()
          handleZoomIn()
          break
        case '-':
          e.preventDefault()
          handleZoomOut()
          break
        case 'f':
        case 'F':
          e.preventDefault()
          toggleFullscreen()
          break
        case 'g':
        case 'G':
          e.preventDefault()
          setShowThumbnails(prev => !prev)
          break
        case 'r':
        case 'R':
          e.preventDefault()  
          resetView()
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [handleNextPage, handlePrevPage, handleZoomIn, handleZoomOut, toggleFullscreen, resetView, isFullscreen, zoom, showThumbnails])

  // Enhanced Touch/Swipe support for mobile
  useEffect(() => {
    let touchStartX = 0
    let touchStartY = 0
    let touchTime = 0
    let isSwiping = false

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX
      touchStartY = e.touches[0].clientY
      touchTime = Date.now()
      isSwiping = false
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartX || !touchStartY) return

      const touchCurrentX = e.touches[0].clientX
      const touchCurrentY = e.touches[0].clientY
      const diffX = Math.abs(touchStartX - touchCurrentX)
      const diffY = Math.abs(touchStartY - touchCurrentY)

      // Prevent default if horizontal swipe is detected
      if (diffX > diffY && diffX > 20) {
        e.preventDefault()
        isSwiping = true
      }
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStartX || !touchStartY || !isSwiping) return

      const touchEndX = e.changedTouches[0].clientX
      const touchEndY = e.changedTouches[0].clientY
      const diffX = touchStartX - touchEndX
      const diffY = touchStartY - touchEndY
      const timeDiff = Date.now() - touchTime

      // Enhanced swipe detection with velocity and distance
      const isHorizontalSwipe = Math.abs(diffX) > Math.abs(diffY)
      const isValidDistance = Math.abs(diffX) > 30
      const isValidVelocity = timeDiff < 500
      const isFastSwipe = Math.abs(diffX) > 100 && timeDiff < 300

      if (isHorizontalSwipe && (isValidDistance && isValidVelocity || isFastSwipe)) {
        if (diffX > 0) {
          handleNextPage()
        } else {
          handlePrevPage()
        }
      }
    }

    if (containerRef.current) {
      const container = containerRef.current
      container.addEventListener('touchstart', handleTouchStart, { passive: true })
      container.addEventListener('touchmove', handleTouchMove, { passive: false })
      container.addEventListener('touchend', handleTouchEnd, { passive: true })
      
      return () => {
        container.removeEventListener('touchstart', handleTouchStart)
        container.removeEventListener('touchmove', handleTouchMove)
        container.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [handleNextPage, handlePrevPage])

  const currentPageData = catalogPages[currentPage - 1]

  return (
    <main className="flex min-h-screen flex-col">
      {!isFullscreen && <SiteHeader />}
      
      {/* CSS Styles for realistic page flip animation */}
      <style jsx>{`
        .flip-container {
          perspective: 1200px;
          transform-style: preserve-3d;
          position: relative;
        }
        
        .page-wrapper {
          position: relative;
          transform-style: preserve-3d;
        }
        
        .page-current, .page-next {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          transform-style: preserve-3d;
        }
        
                 .page-flip-forward {
           animation: pageFlipForward 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
         }
         
         .page-flip-backward {
           animation: pageFlipBackward 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
         }
         
         .page-fade-in {
           animation: pageFadeIn 0.8s ease-out 0.4s both;
         }
        
                 @keyframes pageFlipForward {
           0% {
             transform: rotateY(0deg) rotateX(0deg);
             transform-origin: left center;
             opacity: 1;
           }
           25% {
             transform: rotateY(-15deg) rotateX(2deg);
             transform-origin: left center;
             opacity: 0.4;
           }
           40% {
             transform: rotateY(-60deg) rotateX(4deg);
             transform-origin: left center;
             opacity: 0.1;
           }
           50% {
             transform: rotateY(-90deg) rotateX(5deg);
             transform-origin: left center;
             opacity: 0;
           }
           75% {
             transform: rotateY(-165deg) rotateX(2deg);
             transform-origin: left center;
             opacity: 0;
           }
           100% {
             transform: rotateY(-180deg) rotateX(0deg);
             transform-origin: left center;
             opacity: 0;
           }
         }
         
         @keyframes pageFlipBackward {
           0% {
             transform: rotateY(0deg) rotateX(0deg);
             transform-origin: right center;
             opacity: 1;
           }
           25% {
             transform: rotateY(15deg) rotateX(2deg);
             transform-origin: right center;
             opacity: 0.4;
           }
           40% {
             transform: rotateY(60deg) rotateX(4deg);
             transform-origin: right center;
             opacity: 0.1;
           }
           50% {
             transform: rotateY(90deg) rotateX(5deg);
             transform-origin: right center;
             opacity: 0;
           }
           75% {
             transform: rotateY(165deg) rotateX(2deg);
             transform-origin: right center;
             opacity: 0;
           }
           100% {
             transform: rotateY(180deg) rotateX(0deg);
             transform-origin: right center;
             opacity: 0;
           }
         }
        
        .page-shadow-effect {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.1) 50%, transparent 100%);
          opacity: 0;
          pointer-events: none;
          border-radius: 8px;
        }
        
        .page-flip-forward .page-shadow-effect {
          animation: shadowForward 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .page-flip-backward .page-shadow-effect {
          animation: shadowBackward 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        @keyframes shadowForward {
          0% { opacity: 0; }
          25% { opacity: 0.3; }
          50% { opacity: 0.6; }
          75% { opacity: 0.3; }
          100% { opacity: 0; }
        }
        
                 @keyframes shadowBackward {
           0% { opacity: 0; }
           25% { opacity: 0.3; }
           50% { opacity: 0.6; }
           75% { opacity: 0.3; }
           100% { opacity: 0; }
         }
         
         @keyframes pageFadeIn {
           0% { 
             opacity: 0; 
             transform: scale(0.98);
           }
           100% { 
             opacity: 1; 
             transform: scale(1);
           }
         }
        
        .page-depth {
          box-shadow: 
            0 1px 3px rgba(0,0,0,0.12),
            0 1px 2px rgba(0,0,0,0.24),
            0 4px 8px rgba(0,0,0,0.12),
            0 8px 16px rgba(0,0,0,0.12);
        }
        
        .page-flip-forward .page-depth,
        .page-flip-backward .page-depth {
          box-shadow: 
            0 14px 28px rgba(0,0,0,0.25),
            0 10px 10px rgba(0,0,0,0.22),
            0 2px 4px rgba(0,0,0,0.12);
        }
      `}</style>
      
      <div className={cn(
        "relative flex-1",
        isFullscreen ? "fixed inset-0 z-50 bg-black" : "pt-20"
      )}>
        {!isFullscreen && (
          <div className="absolute inset-0 z-0">
            <AbstractBackground />
          </div>
        )}

        {/* Main Content Container */}
        <div className="relative z-10 h-full">
          {/* Header Section - Only show when not in fullscreen */}
          {!isFullscreen && (
            <div className="bg-background/80 backdrop-blur-sm border-b border-primary/10 py-4 md:py-8">
              <div className="container mx-auto px-4">
                <div className="text-center space-y-2 md:space-y-4">
                  <Badge variant="outline" className="mb-2 md:mb-4 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium">
                    Digital Catalog
                  </Badge>
                  <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                    Miami Stairs Catalog
                  </h1>
                  <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
                    Explore our comprehensive collection of modern staircase designs and architectural solutions
                  </p>
                  <div className="hidden md:flex items-center justify-center gap-4 text-sm text-muted-foreground">
                    <span>Navigate: ← → Keys</span>
                    <span>•</span>
                    <span>Zoom: + - Keys</span>
                    <span>•</span>
                    <span>Fullscreen: F Key</span>
                  </div>
                  <div className="flex md:hidden items-center justify-center gap-2 text-xs text-muted-foreground">
                    <span>Swipe to navigate</span>
                    <span>•</span>
                    <span>Tap to zoom</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Catalog Viewer */}
          <div 
            ref={containerRef}
            className={cn(
              "flex-1 flex flex-col p-4 md:p-8 lg:p-12",
              isFullscreen ? "h-full" : "h-[calc(100vh-280px)] md:min-h-[600px] md:h-auto"
            )}
          >
            {/* Top Controls */}
            <div className={cn(
              "flex items-center justify-between p-2 md:p-4 bg-background/90 backdrop-blur-sm border-b border-primary/10",
              isFullscreen && "bg-black/90"
            )}>
              <div className="flex items-center gap-2 md:gap-4">
                {isFullscreen && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsFullscreen(false)}
                    className="text-white hover:bg-white/10 h-8 md:h-9 px-2 md:px-3"
                  >
                    <Home className="h-3 w-3 md:h-4 md:w-4 md:mr-2" />
                    <span className="hidden md:inline">Exit Fullscreen</span>
                  </Button>
                )}
                <Badge variant="secondary" className="px-2 md:px-3 py-1 text-xs md:text-sm">
                  {currentPage}/{catalogPages.length}
                </Badge>
              </div>

              <div className="flex items-center gap-1 md:gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowThumbnails(!showThumbnails)}
                  className={cn(
                    "h-8 w-8 md:h-9 md:w-9 p-1 md:p-2",
                    isFullscreen && "text-white hover:bg-white/10"
                  )}
                >
                  <Grid3X3 className="h-3 w-3 md:h-4 md:w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomOut}
                  disabled={zoom <= 0.5}
                  className={cn(
                    "h-8 w-8 md:h-9 md:w-9 p-1 md:p-2",
                    isFullscreen && "text-white hover:bg-white/10"
                  )}
                >
                  <ZoomOut className="h-3 w-3 md:h-4 md:w-4" />
                </Button>
                <Badge variant="outline" className="px-1.5 md:px-2 py-1 min-w-[40px] md:min-w-[60px] text-center text-xs md:text-sm">
                  {Math.round(zoom * 100)}%
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomIn}
                  disabled={zoom >= 4}
                  className={cn(
                    "h-8 w-8 md:h-9 md:w-9 p-1 md:p-2",
                    isFullscreen && "text-white hover:bg-white/10"
                  )}
                >
                  <ZoomIn className="h-3 w-3 md:h-4 md:w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetView}
                  className={cn(
                    "h-8 w-8 md:h-9 md:w-9 p-1 md:p-2",
                    isFullscreen && "text-white hover:bg-white/10"
                  )}
                >
                  <RotateCcw className="h-3 w-3 md:h-4 md:w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleFullscreen}
                  className={cn(
                    "h-8 w-8 md:h-9 md:w-9 p-1 md:p-2",
                    isFullscreen && "text-white hover:bg-white/10"
                  )}
                >
                  {isFullscreen ? <Minimize className="h-3 w-3 md:h-4 md:w-4" /> : <Maximize className="h-3 w-3 md:h-4 md:w-4" />}
                </Button>
              </div>
            </div>

            {/* Image Viewer */}
            <div className={cn(
              "flex-1 relative overflow-hidden flip-container flex items-center justify-center",
              isFullscreen ? "bg-black" : "bg-muted/30"
            )}>
              <div
                ref={imageRef}
                className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing max-h-full"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              >
                <div
                  className="relative transition-transform duration-300 ease-out flex items-center justify-center"
                  style={{
                    transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`
                  }}
                >
                  {/* Next page (underneath, fades in) */}
                  {nextPage && (
                    <div className={cn(
                      "absolute inset-0 page-fade-in flex items-center justify-center"
                    )}>
                      <div className="relative page-depth">
                        <Image
                          src={catalogPages[nextPage - 1].src}
                          alt={catalogPages[nextPage - 1].alt}
                          width={800}
                          height={1000}
                          className="max-w-full max-h-[60vh] md:max-h-[80vh] lg:max-h-full object-contain rounded-lg"
                          quality={95}
                        />
                      </div>
                    </div>
                  )}

                  {/* Current page (on top, flips away) */}
                  <div className={cn(
                    "relative page-wrapper flex items-center justify-center",
                    isFlipping && flipDirection === 'forward' && "page-flip-forward",
                    isFlipping && flipDirection === 'backward' && "page-flip-backward"
                  )}>
                    <div className={cn(
                      "relative page-depth",
                      isFlipping && "page-shadow"
                    )}>
                      <Image
                        src={catalogPages[currentPage - 1].src}
                        alt={catalogPages[currentPage - 1].alt}
                        width={800}
                        height={1000}
                        className="max-w-full max-h-[60vh] md:max-h-[80vh] lg:max-h-full object-contain rounded-lg"
                        quality={typeof window !== 'undefined' && window.innerWidth < 768 ? 85 : 95}
                        onLoadStart={() => setIsLoading(true)}
                        onLoadingComplete={() => setIsLoading(false)}
                      />
                      
                      {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-lg">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        </div>
                      )}
                      
                      {/* Page shadow effect */}
                      <div className="page-shadow-effect" />
                      
                      {/* Page curl highlight effect */}
                      {isFlipping && (
                        <div className={cn(
                          "absolute inset-0 rounded-lg pointer-events-none",
                          flipDirection === 'forward' 
                            ? "bg-gradient-to-r from-transparent via-white/5 to-white/10" 
                            : "bg-gradient-to-l from-transparent via-white/5 to-white/10"
                        )} />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows - Mobile Optimized */}
              <Button
                variant="ghost"
                size="lg"
                className={cn(
                  "absolute left-2 md:left-4 top-1/2 -translate-y-1/2 h-10 w-10 md:h-12 md:w-12 rounded-full shadow-lg border transition-all duration-200 touch-manipulation",
                  isFullscreen 
                    ? "bg-white/10 text-white hover:bg-white/20 border-white/30 hover:border-white/50 backdrop-blur-sm" 
                    : "bg-white/90 hover:bg-white text-gray-800 border-gray-200 hover:border-gray-300 shadow-md hover:shadow-lg backdrop-blur-sm dark:bg-white/10 dark:hover:bg-white/20 dark:text-white dark:border-white/30 dark:hover:border-white/50",
                  (currentPage === 1 || isFlipping) && "opacity-50 cursor-not-allowed"
                )}
                onClick={handlePrevPage}
                disabled={currentPage === 1 || isFlipping}
              >
                <ChevronLeft className="h-4 w-4 md:h-6 md:w-6" />
              </Button>

              <Button
                variant="ghost"
                size="lg"
                className={cn(
                  "absolute right-2 md:right-4 top-1/2 -translate-y-1/2 h-10 w-10 md:h-12 md:w-12 rounded-full shadow-lg border transition-all duration-200 touch-manipulation",
                  isFullscreen 
                    ? "bg-white/10 text-white hover:bg-white/20 border-white/30 hover:border-white/50 backdrop-blur-sm" 
                    : "bg-white/90 hover:bg-white text-gray-800 border-gray-200 hover:border-gray-300 shadow-md hover:shadow-lg backdrop-blur-sm dark:bg-white/10 dark:hover:bg-white/20 dark:text-white dark:border-white/30 dark:hover:border-white/50",
                  (currentPage === catalogPages.length || isFlipping) && "opacity-50 cursor-not-allowed"
                )}
                onClick={handleNextPage}
                disabled={currentPage === catalogPages.length || isFlipping}
              >
                <ChevronRight className="h-4 w-4 md:h-6 md:w-6" />
              </Button>
            </div>

            {/* Page Progress Indicator - Mobile Optimized */}
            <div className={cn(
              "p-2 md:p-4 bg-background/90 backdrop-blur-sm border-t border-primary/10",
              isFullscreen && "bg-black/90"
            )}>
              <div className="flex items-center justify-center gap-2 md:gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1 || isFlipping}
                  className={cn(
                    "flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg transition-all duration-200 font-medium text-xs md:text-sm touch-manipulation",
                    isFullscreen 
                      ? "text-white hover:bg-white/10 border border-white/20 hover:border-white/30" 
                      : "text-foreground hover:bg-muted/50 border border-border/30 hover:border-border/50 dark:text-white",
                    (currentPage === 1 || isFlipping) && "opacity-50"
                  )}
                >
                  <span className={cn(
                    "text-sm md:text-lg font-bold",
                    isFullscreen ? "text-white" : "text-foreground dark:text-white"
                  )}>
                    ←
                  </span>
                  <span className="hidden sm:inline">
                    {isFlipping && flipDirection === 'backward' ? 'Flipping...' : 'Previous'}
                  </span>
                </Button>

                {/* Page Dots - Mobile Optimized */}
                <div className="flex items-center gap-1.5 md:gap-2 px-2">
                  {catalogPages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handlePageSelect(index + 1)}
                      disabled={isFlipping}
                      className={cn(
                        "w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-all duration-200 touch-manipulation",
                        index + 1 === currentPage
                          ? "bg-primary w-6 md:w-8"
                          : "bg-muted-foreground/30 hover:bg-muted-foreground/50",
                        isFullscreen && (
                          index + 1 === currentPage
                            ? "bg-white"
                            : "bg-white/30 hover:bg-white/50"
                        ),
                        isFlipping && "opacity-50 cursor-not-allowed"
                      )}
                    />
                  ))}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={currentPage === catalogPages.length || isFlipping}
                  className={cn(
                    "flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg transition-all duration-200 font-medium text-xs md:text-sm touch-manipulation",
                    isFullscreen 
                      ? "text-white hover:bg-white/10 border border-white/20 hover:border-white/30" 
                      : "text-foreground hover:bg-muted/50 border border-border/30 hover:border-border/50 dark:text-white",
                    (currentPage === catalogPages.length || isFlipping) && "opacity-50"
                  )}
                >
                  <span className="hidden sm:inline">
                    {isFlipping && flipDirection === 'forward' ? 'Flipping...' : 'Next'}
                  </span>
                  <span className={cn(
                    "text-sm md:text-lg font-bold",
                    isFullscreen ? "text-white" : "text-foreground dark:text-white"
                  )}>
                    →
                  </span>
                </Button>
              </div>
            </div>
          </div>

          {/* Thumbnail Grid Overlay */}
          {showThumbnails && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-background rounded-lg p-6 max-w-6xl w-full max-h-[80vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">All Pages</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowThumbnails(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {catalogPages.map((page) => (
                    <button
                      key={page.id}
                      onClick={() => handlePageSelect(page.id)}
                      className={cn(
                        "relative group overflow-hidden rounded-lg border-2 transition-all duration-200",
                        currentPage === page.id
                          ? "border-primary ring-2 ring-primary/20"
                          : "border-muted hover:border-primary/50"
                      )}
                    >
                      <Image
                        src={page.src}
                        alt={page.alt}
                        width={200}
                        height={250}
                        className="w-full h-32 object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      <div className="absolute bottom-2 left-2 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        Page {page.id}
                      </div>
                      {currentPage === page.id && (
                        <div className="absolute top-2 right-2 w-3 h-3 bg-primary rounded-full" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {!isFullscreen && <SiteFooter />}
      {!isFullscreen && <ScrollToTop />}
    </main>
  )
} 