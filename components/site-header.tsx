"use client"

import { siteConfig } from "@/config/site"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/mobile-nav"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isScrolled 
          ? "bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/50 border-b border-gray-200/60 dark:border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.15)]" 
          : "bg-transparent dark:bg-transparent"
      }`}
    >
      <div className="container flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8 md:gap-10">
          <Link 
            href="/" 
            className="flex items-center relative group"
          >
            {/* Subtle glow effect on hover */}
            <div className={`absolute inset-0 rounded-full blur-md bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 scale-75 ${isScrolled ? 'opacity-0' : ''}`}></div>
            
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png"
              alt="Miami Stairs Logo"
              width={180}
              height={40}
              className="p-2 h-auto transition-all duration-300 group-hover:scale-105"
              priority
            />
          </Link>
          
          <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {[
              { href: "/", label: "Home", title: "Miami Stairs Homepage - Custom Staircase Design" },
              { href: "/about", label: "About", title: "About Miami Stairs - Our Story and Expertise" },
              { href: "/designs", label: "Designs", title: "Custom Staircase Designs - Modern & Luxury Stairs" },
              { href: "/gallery", label: "Gallery", title: "Staircase Gallery - Our Portfolio of Work" },
              { href: "/catalog", label: "Catalog", title: "Digital Catalog - Browse Our Staircase Collection" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                title={link.title}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide uppercase transition-all duration-400 rounded-md hover:bg-primary/5 cursor-pointer ${
                  pathname === link.href 
                    ? "text-primary" 
                    : "text-foreground/70 hover:text-primary dark:text-muted-foreground"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-px bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center justify-end space-x-4">
          <ThemeToggle />
          <Link href="/contact" className="hidden md:block" title="Contact Miami Stairs for Custom Staircase Quote">
            <Button 
              size="lg" 
              className="bg-primary/10 text-primary dark:bg-primary/15 hover:bg-primary/20 dark:hover:bg-primary/25 transition-all duration-500 px-6 py-2.5 text-xs font-medium tracking-widest uppercase border border-primary/20 hover:border-primary/40 backdrop-blur-sm relative overflow-hidden group cursor-pointer hover:shadow-[0_0_24px_rgba(56,182,255,0.12)]"
              aria-label="Contact Miami Stairs for a free quote"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-out" />
              Contact Us
            </Button>
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

