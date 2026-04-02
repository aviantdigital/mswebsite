"use client"

import { motion } from "framer-motion"
import { StepBackIcon as Stairs, Ruler, PaintBucket, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

const designs = [
  {
    icon: Stairs,
    title: "Custom Staircase Design",
    description: "Bespoke designs tailored to your space and style preferences.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Modern%20ARC.jpg-vT8fgUtz9YNm8TH7Fg5tOM2MqkCLwx.jpeg"
  },
  {
    icon: Ruler,
    title: "Precision Installation",
    description: "Expert installation ensuring perfect fit and finish.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Angle%20ARC.jpg-zSfuudBfrqbvxZrPDa2E95joRc9jvM.jpeg"
  },
  {
    icon: PaintBucket,
    title: "Finishing & Refinishing",
    description: "High-quality finishes and refinishing services for existing staircases.",
    image: "/images/Photos/Seamless ARC Set 1 Photo 2.jpeg"
  },
  {
    icon: Wrench,
    title: "Staircase Renovation",
    description: "Transform your existing staircase with our renovation services.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tower%20ARC.jpg-F9LKDHT7XblzZp8YRji1x4YasuTseG.jpeg"
  },
]

export function DesignsOverviewSection() {
  return (
    <section className="relative py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-tight bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
            Elevate Your Space
          </h2>
          <div className="mt-4 mx-auto w-16 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
          <p className="mt-6 text-base text-muted-foreground max-w-xl mx-auto font-light tracking-wide leading-relaxed">
            We combine artistry with engineering to create stunning staircases that become the centerpiece of your space.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {designs.map((design, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.4, 0, 0.2, 1] }}
              className="group relative overflow-hidden rounded-2xl glass-card cursor-pointer"
            >
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={design.image}
                  alt={design.title}
                  fill
                  className="object-cover opacity-15 group-hover:opacity-25 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] transform group-hover:scale-105"
                />
              </div>
              
              <div className="relative p-8">
                <design.icon className="h-10 w-10 text-primary mb-6 transition-transform duration-500 group-hover:scale-110" />
                <h3 className="text-2xl font-heading font-semibold mb-3 tracking-tight">{design.title}</h3>
                <p className="text-muted-foreground/80 mb-6 font-light leading-relaxed">{design.description}</p>
                <Button
                  variant="outline"
                  className="border-primary/15 hover:border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-500 text-xs tracking-widest uppercase cursor-pointer"
                >
                  Learn More
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="mt-16 text-center"
        >
          <p className="text-lg mb-8 text-muted-foreground/80 font-light tracking-wide">
            Ready to transform your space with a stunning custom staircase?
          </p>
          <Link href="/contact">
            <Button 
              size="lg" 
              className="bg-primary/10 text-primary dark:bg-primary/15 hover:bg-primary/20 dark:hover:bg-primary/25 transition-all duration-500 px-10 py-6 text-xs font-medium tracking-widest uppercase border border-primary/20 hover:border-primary/40 backdrop-blur-sm relative overflow-hidden group cursor-pointer hover:shadow-[0_0_30px_rgba(56,182,255,0.12)]"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-out" />
              Get Started
            </Button>
          </Link>
        </motion.div>
      </div>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: radial-gradient(circle at 1px 1px, hsl(var(--primary) / 0.15) 1px, transparent 0);
          background-size: 40px 40px;
        }
      `}</style>
    </section>
  )
}

