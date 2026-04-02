"use client"

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

interface AbstractBackgroundProps {
  className?: string;
}

export function AbstractBackground({ className = "" }: AbstractBackgroundProps) {
  const [isMobile, setIsMobile] = useState(false);
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkMobile();
    
    // Add resize listener
    window.addEventListener('resize', checkMobile);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Determine positioning based on className
  const isAbsolute = className.includes('!absolute');
  const positionClass = isAbsolute ? 'absolute' : 'fixed';
  
  // Only render client-side
  if (!mounted) return null;
  
  // Determine if we're in light or dark mode
  const isLightMode = theme === 'light' || resolvedTheme === 'light';

  return (
    <div className={`${positionClass} inset-0 w-full h-full min-h-screen overflow-hidden pointer-events-none ${className.replace('!absolute', '')}`} style={{ height: '100vh', minHeight: '100%' }}>
      {/* Gradient background - optimized for both light and dark modes */}
      <div 
        className="absolute inset-0 w-full h-full transition-colors duration-300" 
        style={{ 
          background: isLightMode 
            ? 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' 
            : 'linear-gradient(135deg, #050505 0%, #0a0a0a 100%)',
          minHeight: '100vh' 
        }} 
      />
      
      {/* Organic waves and ripples SVG - adjusted opacity for light/dark modes */}
      <svg 
        className="absolute inset-0 w-full h-full transition-opacity duration-300" 
        style={{
          opacity: isLightMode ? 0.15 : 0.25,
          minHeight: '100vh'
        }}
        viewBox="0 0 1000 1000" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Enhanced gradients for waves - adjusted for both light and dark backgrounds */}
          <radialGradient id="waveGradient1" cx="50%" cy="50%" r="70%" fx="50%" fy="50%">
            <stop offset="0%" stopColor={isLightMode ? "#0072CE" : "#38b6ff"} stopOpacity="0.9" />
            <stop offset="70%" stopColor={isLightMode ? "#0072CE" : "#38b6ff"} stopOpacity="0.3" />
            <stop offset="100%" stopColor={isLightMode ? "#0072CE" : "#38b6ff"} stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="waveGradient2" cx="50%" cy="50%" r="70%" fx="50%" fy="50%">
            <stop offset="0%" stopColor={isLightMode ? "#d6336c" : "#ff4992"} stopOpacity="0.9" />
            <stop offset="70%" stopColor={isLightMode ? "#d6336c" : "#ff4992"} stopOpacity="0.3" />
            <stop offset="100%" stopColor={isLightMode ? "#d6336c" : "#ff4992"} stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="waveGradient3" cx="50%" cy="50%" r="70%" fx="40%" fy="40%">
            <stop offset="0%" stopColor={isLightMode ? "#0072CE" : "#38b6ff"} stopOpacity="0.7" />
            <stop offset="50%" stopColor={isLightMode ? "#d6336c" : "#ff4992"} stopOpacity="0.4" />
            <stop offset="100%" stopColor={isLightMode ? "#d6336c" : "#ff4992"} stopOpacity="0" />
          </radialGradient>
          
          {/* Enhanced blur filters */}
          <filter id="ultraSoftBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="25" />
          </filter>
          
          <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" />
          </filter>
          
          <filter id="subtleBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
          </filter>
        </defs>
        
        {/* Completely organic flowing wave forms */}
        <path 
          d="M-100,300 C0,250 100,320 200,280 C300,240 400,300 500,260 C600,220 700,280 800,240 C900,200 1000,260 1100,220 C1200,180 1300,240 1400,200 L1400,1100 L-100,1100 Z" 
          fill="url(#waveGradient1)" 
          opacity={isLightMode ? "0.3" : "0.4"}
          filter="url(#ultraSoftBlur)"
        />
        
        <path 
          d="M-200,500 C-100,460 0,520 100,480 C200,440 300,500 400,460 C500,420 600,480 700,440 C800,400 900,460 1000,420 C1100,380 1200,440 1300,400 L1300,1100 L-200,1100 Z" 
          fill="url(#waveGradient2)" 
          opacity={isLightMode ? "0.25" : "0.3"}
          filter="url(#ultraSoftBlur)"
        />
        
        {/* Organic blob circles with enhanced blur */}
        <circle cx="300" cy="300" r="150" fill="url(#waveGradient1)" opacity={isLightMode ? "0.2" : "0.25"} filter="url(#softBlur)" />
        <circle cx="700" cy="600" r="180" fill="url(#waveGradient2)" opacity={isLightMode ? "0.2" : "0.25"} filter="url(#softBlur)" />
        
        {!isMobile && (
          <>
            <circle cx="200" cy="700" r="120" fill="url(#waveGradient1)" opacity={isLightMode ? "0.15" : "0.2"} filter="url(#softBlur)" />
            <circle cx="800" cy="200" r="160" fill="url(#waveGradient2)" opacity={isLightMode ? "0.15" : "0.2"} filter="url(#softBlur)" />
          </>
        )}
        
        {/* Flowing curved paths with rounded caps and joins */}
        <path 
          d="M100,200 C200,170 300,230 400,200 C500,170 600,230 700,200 C800,170 900,230 1000,200" 
          stroke="url(#waveGradient1)" 
          strokeWidth="16" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none" 
          opacity={isLightMode ? "0.2" : "0.3"}
          filter="url(#softBlur)"
        />
        
        <path 
          d="M0,400 C100,370 200,430 300,400 C400,370 500,430 600,400 C700,370 800,430 900,400" 
          stroke="url(#waveGradient2)" 
          strokeWidth="16" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none" 
          opacity={isLightMode ? "0.2" : "0.3"}
          filter="url(#softBlur)"
        />
        
        {!isMobile && (
          <>
            <path 
              d="M200,600 C300,570 400,630 500,600 C600,570 700,630 800,600" 
              stroke="url(#waveGradient3)" 
              strokeWidth="12" 
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none" 
              opacity={isLightMode ? "0.15" : "0.25"}
              filter="url(#softBlur)"
            />
            
            <path 
              d="M100,800 C200,770 300,830 400,800 C500,770 600,830 700,800" 
              stroke="url(#waveGradient1)" 
              strokeWidth="12" 
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none" 
              opacity={isLightMode ? "0.15" : "0.25"}
              filter="url(#softBlur)"
            />
          </>
        )}
        
        {/* Organic blob shapes with bezier curves */}
        <path 
          d="M700,300 C750,250 820,260 850,300 C880,340 870,400 830,440 C790,480 730,470 700,430 C670,390 650,350 700,300 Z" 
          fill="url(#waveGradient1)" 
          opacity={isLightMode ? "0.15" : "0.2"}
          filter="url(#subtleBlur)"
        />
        
        <path 
          d="M300,700 C350,650 420,660 450,700 C480,740 470,800 430,840 C390,880 330,870 300,830 C270,790 250,750 300,700 Z" 
          fill="url(#waveGradient2)" 
          opacity={isLightMode ? "0.15" : "0.2"}
          filter="url(#subtleBlur)"
        />
        
        {/* Additional organic wave forms */}
        <path 
          d="M-100,700 C0,670 100,730 200,700 C300,670 400,730 500,700 C600,670 700,730 800,700 C900,670 1000,730 1100,700 C1200,670 1300,730 1400,700 L1400,1100 L-100,1100 Z" 
          fill="url(#waveGradient3)" 
          opacity="0.2"
          filter="url(#ultraSoftBlur)"
        />
      </svg>
      
      {/* Subtle noise texture overlay for added depth - adjusted for light/dark modes */}
      <div 
        className="absolute inset-0 w-full h-full mix-blend-overlay transition-opacity duration-300" 
        style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
          opacity: isLightMode ? 0.03 : 0.05,
          minHeight: '100vh'
        }} 
      />
    </div>
  );
} 