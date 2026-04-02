"use client"

import Image from "next/image"
import Link from "next/link"
import { Phone, Facebook, Instagram, ChevronRight } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function SiteFooter() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  // Only render client-side
  if (!mounted) return null
  
  // Determine if we're in light or dark mode
  const isLightMode = theme === 'light' || resolvedTheme === 'light'
  
  return (
    <footer className="relative w-full overflow-hidden bg-transparent">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-primary/15 to-transparent w-full"></div>
      </div>
      
      <div className="container mx-auto px-4 pt-16 pb-8 bg-transparent backdrop-blur-[2px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="flex flex-col items-center lg:items-start space-y-6">
            <Link href="/" className="transition-all hover:scale-105 duration-500 cursor-pointer" aria-label="Miami Stairs Home">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png"
                alt="Miami Stairs Logo"
                width={180}
                height={42}
                className="p-2"
              />
            </Link>
            <div className="flex space-x-3">
              <Link 
                href="#" 
                className={`p-2.5 rounded-xl ${isLightMode ? 'bg-gray-100 text-gray-500 hover:bg-primary/10' : 'bg-white/[0.04] text-gray-400 hover:bg-primary/10'} hover:text-primary transition-all duration-400 cursor-pointer`}
                aria-label="Facebook"
                tabIndex={0}
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link 
                href="https://www.instagram.com/miamistairs/" 
                className={`p-2.5 rounded-xl ${isLightMode ? 'bg-gray-100 text-gray-500 hover:bg-primary/10' : 'bg-white/[0.04] text-gray-400 hover:bg-primary/10'} hover:text-primary transition-all duration-400 cursor-pointer`}
                aria-label="Instagram"
                tabIndex={0}
              >
                <Instagram className="h-4 w-4" />
              </Link>
            </div>
            <div className="flex items-center space-x-5 opacity-60 hover:opacity-80 transition-opacity duration-400">
              <Image
                src="https://zthbzyhgloswpyejioow.supabase.co/storage/v1/object/public/Branding//Vitra&Mittal%20Logo.png"
                alt="Vitra&Mittal Logo"
                width={90}
                height={22}
                className={`p-0 ${isLightMode ? 'invert' : ''}`}
              />
              <Image
                src="https://zthbzyhgloswpyejioow.supabase.co/storage/v1/object/public/Branding//SMA%20White.png"
                alt="SMA Logo"
                width={72}
                height={17}
                className={`p-0 ${isLightMode ? 'invert' : ''}`}
              />
            </div>
          </div>

          <div className="flex flex-col items-center space-y-6 lg:items-start">
            <h3 className="text-sm font-medium tracking-widest uppercase text-primary">Contact</h3>
            <div className="flex flex-col space-y-4">
              <a href="tel:+13055078886" className="group flex items-center space-x-3 transition-all duration-400 hover:translate-x-1 cursor-pointer" aria-label="Call Miami Stairs">
                <div className="p-2 rounded-xl bg-primary/[0.06] group-hover:bg-primary/[0.12] transition-colors duration-400">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <span className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-gray-400'} group-hover:text-primary transition-colors duration-400`}>(305) 507-8886</span>
              </a>
              <a href="mailto:info@miamistairs.com" className="group flex items-center space-x-3 transition-all duration-400 hover:translate-x-1 cursor-pointer" aria-label="Email Miami Stairs">
                <div className="p-2 rounded-xl bg-primary/[0.06] group-hover:bg-primary/[0.12] transition-colors duration-400">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-primary">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <span className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-gray-400'} group-hover:text-primary transition-colors duration-400`}>info@miamistairs.com</span>
              </a>
              <div className="group flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-primary/[0.06]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-primary">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-gray-400'}`}>7901 4th St N, St. Petersburg, FL 33702</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center space-y-6 lg:items-start">
            <h3 className="text-sm font-medium tracking-widest uppercase text-primary">Navigate</h3>
            <div className="flex flex-col items-center space-y-1.5 lg:items-start w-full max-w-xs">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/designs", label: "Designs" },
                { href: "/gallery", label: "Gallery" },
                { href: "/catalog", label: "Catalog" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="group w-full cursor-pointer" tabIndex={0} aria-label={`Go to ${link.label}`}>
                  <div className="flex items-center justify-between py-2.5 px-3 rounded-lg transition-all duration-400 hover:bg-primary/[0.06] dark:hover:bg-primary/[0.04]">
                    <span className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-gray-400'} group-hover:text-primary transition-colors duration-400 tracking-wide`}>
                      {link.label}
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 text-primary/0 group-hover:text-primary/50 transform transition-all duration-400 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-gray-200/60 dark:border-white/[0.06]">
          <div className="text-center space-y-1">
            <p className={`text-xs tracking-wide ${isLightMode ? 'text-gray-400' : 'text-gray-500'}`}>
              &copy; {new Date().getFullYear()} Miami Stairs. All rights reserved.
            </p>
            <p className={`text-xs tracking-wide ${isLightMode ? 'text-gray-400' : 'text-gray-500'}`}>A Vitra Mittal Company</p>
          </div>
        </div>
      </div>
    </footer>
  )
}