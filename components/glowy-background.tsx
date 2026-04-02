"use client"

import React, { useEffect, useState } from "react";

interface GlowyBackgroundProps {
  className?: string;
}

export function GlowyBackground({ className = "" }: GlowyBackgroundProps) {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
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

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Primary glow (blue) */}
      <div 
        className={`absolute ${isMobile ? 'top-[5%] left-[0%] w-[60vw] h-[60vw]' : 'top-[10%] left-[5%] w-[40vw] h-[40vw]'} max-w-[600px] max-h-[600px] rounded-full bg-primary/20 blur-[80px] opacity-70`}
        style={{ 
          background: "radial-gradient(circle, rgba(56,182,255,0.3) 0%, rgba(56,182,255,0) 70%)" 
        }}
      />
      
      {/* Secondary glow (pink) */}
      <div 
        className={`absolute ${isMobile ? 'bottom-[10%] right-[0%] w-[50vw] h-[50vw]' : 'bottom-[15%] right-[10%] w-[35vw] h-[35vw]'} max-w-[500px] max-h-[500px] rounded-full bg-secondary/20 blur-[100px] opacity-60`}
        style={{ 
          background: "radial-gradient(circle, rgba(255,73,146,0.25) 0%, rgba(255,73,146,0) 70%)" 
        }}
      />
      
      {/* Accent glow (blue-white) - hidden on mobile */}
      {!isMobile && (
        <div 
          className="absolute top-[40%] right-[20%] w-[25vw] h-[25vw] max-w-[300px] max-h-[300px] rounded-full blur-[60px] opacity-50"
          style={{ 
            background: "radial-gradient(circle, rgba(220,240,255,0.4) 0%, rgba(56,182,255,0) 70%)" 
          }}
        />
      )}
      
      {/* Small accent (pink) - hidden on mobile */}
      {!isMobile && (
        <div 
          className="absolute top-[60%] left-[15%] w-[20vw] h-[20vw] max-w-[200px] max-h-[200px] rounded-full blur-[60px] opacity-40"
          style={{ 
            background: "radial-gradient(circle, rgba(255,73,146,0.2) 0%, rgba(255,73,146,0) 70%)" 
          }}
        />
      )}
      
      {/* Completely organic shapes with no straight lines */}
      <svg 
        className="absolute inset-0 w-full h-full opacity-[0.07] dark:opacity-[0.03]" 
        viewBox="0 0 1000 1000" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Enhanced blur filters */}
          <filter id="softGlow1" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" />
          </filter>
          <filter id="softGlow2" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" />
          </filter>
          <filter id="softGlow3" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
          </filter>
          
          {/* Radial gradients for organic shapes */}
          <radialGradient id="blobGradient1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#38b6ff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#38b6ff" stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="blobGradient2" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#ff4992" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ff4992" stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="blobGradient3" cx="50%" cy="50%" r="50%" fx="40%" fy="40%">
            <stop offset="0%" stopColor="#38b6ff" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#ff4992" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ff4992" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Organic blob shapes with bezier curves */}
        <path 
          d="M300,300 C350,250 400,270 450,250 C500,230 550,250 580,300 C610,350 590,400 550,430 C510,460 450,450 400,430 C350,410 320,380 300,350 C280,320 270,330 300,300 Z" 
          fill="url(#blobGradient1)" 
          opacity="0.4"
          filter="url(#softGlow1)"
        />
        
        {!isMobile && (
          <path 
            d="M700,500 C750,470 800,480 840,520 C880,560 890,620 860,670 C830,720 780,740 730,720 C680,700 650,650 650,600 C650,550 670,520 700,500 Z" 
            fill="url(#blobGradient2)" 
            opacity="0.35"
            filter="url(#softGlow2)"
          />
        )}
        
        {/* Flowing curved paths */}
        <path 
          d="M100,400 C150,380 200,420 250,400 C300,380 350,420 400,400 C450,380 500,420 550,400 C600,380 650,420 700,400 C750,380 800,420 850,400" 
          fill="none" 
          stroke="url(#blobGradient1)" 
          strokeWidth={isMobile ? "10" : "18"}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.3"
          filter="url(#softGlow2)"
        />
        
        {!isMobile && (
          <path 
            d="M200,600 C250,580 300,620 350,600 C400,580 450,620 500,600 C550,580 600,620 650,600 C700,580 750,620 800,600" 
            fill="none" 
            stroke="url(#blobGradient2)" 
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.25"
            filter="url(#softGlow2)"
          />
        )}
        
        {/* Organic circular blobs */}
        <circle 
          cx="200" 
          cy="200" 
          r={isMobile ? "50" : "80"} 
          fill="url(#blobGradient1)" 
          opacity="0.4" 
          filter="url(#softGlow3)" 
        />
        
        {!isMobile && (
          <>
            <circle 
              cx="800" 
              cy="300" 
              r="70" 
              fill="url(#blobGradient2)" 
              opacity="0.3" 
              filter="url(#softGlow3)" 
            />
            
            <circle 
              cx="500" 
              cy="700" 
              r="90" 
              fill="url(#blobGradient3)" 
              opacity="0.35" 
              filter="url(#softGlow3)" 
            />
          </>
        )}
        
        {/* Wavy organic shapes */}
        <path 
          d="M400,800 C450,780 500,820 550,800 C600,780 650,820 700,800 C750,780 800,820 850,800 C900,780 950,820 1000,800 L1000,1000 L400,1000 Z" 
          fill="url(#blobGradient1)" 
          opacity="0.2"
          filter="url(#softGlow1)"
        />
        
        {!isMobile && (
          <path 
            d="M0,700 C50,680 100,720 150,700 C200,680 250,720 300,700 C350,680 400,720 450,700 C500,680 550,720 600,700 L600,1000 L0,1000 Z" 
            fill="url(#blobGradient2)" 
            opacity="0.15"
            filter="url(#softGlow1)"
          />
        )}
      </svg>
    </div>
  );
} 