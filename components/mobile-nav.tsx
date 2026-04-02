"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export function MobileNav() {
  const [open, setOpen] = React.useState(false)
  const pathname = usePathname()

  const handleClose = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="pr-0">
        <div className="flex flex-col h-full">
          <div className="flex justify-center mb-8 mt-4">
            <Link href="/" onClick={handleClose} className="transition-transform hover:scale-105 duration-300">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png"
                alt="Miami Stairs Logo"
                width={180}
                height={42}
                className="p-2"
              />
            </Link>
          </div>
          <nav className="flex flex-col space-y-4">
            <Link
              href="/"
              onClick={handleClose}
              className={`flex items-center text-lg font-semibold transition-colors hover:text-primary ${pathname === "/" ? "text-primary" : "text-muted-foreground"}`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={handleClose}
              className={`flex items-center text-lg font-semibold transition-colors hover:text-primary ${pathname === "/about" ? "text-primary" : "text-muted-foreground"}`}
            >
              About
            </Link>
            <Link
              href="/designs"
              onClick={handleClose}
              className={`flex items-center text-lg font-semibold transition-colors hover:text-primary ${pathname === "/designs" ? "text-primary" : "text-muted-foreground"}`}
            >
              Designs
            </Link>
            <Link
              href="/gallery"
              onClick={handleClose}
              className={`flex items-center text-lg font-semibold transition-colors hover:text-primary ${pathname === "/gallery" ? "text-primary" : "text-muted-foreground"}`}
            >
              Gallery
            </Link>
            <Link
              href="/catalog"
              onClick={handleClose}
              className={`flex items-center text-lg font-semibold transition-colors hover:text-primary ${pathname === "/catalog" ? "text-primary" : "text-muted-foreground"}`}
            >
              Catalog
            </Link>
            <Link
              href="/contact"
              onClick={handleClose}
              className={`flex items-center text-lg font-semibold transition-colors hover:text-primary ${pathname === "/contact" ? "text-primary" : "text-muted-foreground"}`}
            >
              Contact
            </Link>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  )
}

