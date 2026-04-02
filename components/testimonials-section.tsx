"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Star, Quote, User } from "lucide-react"
import { memo, useState, useEffect } from "react"
import { useTheme } from "next-themes"

// Testimonials data with optimized local image paths and fallbacks
const testimonials = [
  {
    name: "Pamela Chimenti",
    role: "Homeowner",
    image: "/images/testimonials/testimonial-1.jpg",
    fallbackImage: "https://i.pravatar.cc/100?img=1", // Fallback to remote image if local isn't available
    content:
      "We hired Miami Stairs and their team to install a staircase in our new home, and they did an exceptional job! The craftsmanship is top-notch, and the design perfectly complements our space. The team was professional, efficient, and easy to work with. Highly recommend!!!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Interior Designer",
    image: "/images/testimonials/testimonial-2.jpg",
    fallbackImage: "https://i.pravatar.cc/100?img=2", // Fallback to remote image if local isn't available
    content:
      "As an interior designer, I've worked with many contractors, but Miami Stairs stands out. Their team is professional, creative, and always delivers on time.",
    rating: 5,
  },
  {
    name: "Devin Donnelly",
    role: "Homeowner",
    image: "/images/testimonials/testimonial-3.jpg",
    fallbackImage: "https://i.pravatar.cc/100?img=3", // Fallback to remote image if local isn't available
    content:
      "Amazing service! Everything was done and complete in a timely manner, and their professionalism is outstanding! I would highly recommend these guys 👍",
    rating: 5,
  },
]

// Memoized testimonial card component to prevent unnecessary re-renders
const TestimonialCard = memo(({ testimonial, index, isLightMode }: { testimonial: typeof testimonials[0], index: number, isLightMode: boolean }) => {
  const [imgError, setImgError] = useState(false);
  
  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.15, 0.3), ease: [0.4, 0, 0.2, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="group relative glass-card rounded-2xl p-7 hover:-translate-y-1.5 transform-gpu"
      style={{ willChange: "transform", transform: "translateZ(0)" }}
    >
      <div className="absolute top-6 right-6 opacity-[0.06] group-hover:opacity-[0.1] transition-opacity duration-500">
        <Quote className="h-16 w-16 text-primary" />
      </div>
      
      <div className="relative mb-6">
        <p className={`${isLightMode ? 'text-gray-600' : 'text-gray-300'} leading-relaxed font-light text-[15px] italic`}>
          &ldquo;{testimonial.content}&rdquo;
        </p>
      </div>

      <div className="flex items-center mb-4">
        <div className="flex mr-2 gap-0.5">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star 
              key={i} 
              className="h-4 w-4 text-primary fill-primary/80 group-hover:fill-primary transition-all duration-400" 
              style={{ transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
      </div>
      
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 dark:via-primary/15 to-transparent mb-5" />
      
      <div className="flex items-center relative z-10">
        <div className="relative">
          <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-primary/30 to-secondary/30 opacity-0 group-hover:opacity-60 transition-opacity duration-500 blur-[2px]"></div>
          {imgError ? (
            testimonial.fallbackImage ? (
              <Image
                src={testimonial.fallbackImage}
                alt={`${testimonial.name}'s profile picture`}
                width={48}
                height={48}
                className={`rounded-full relative ${isLightMode ? 'border border-gray-100' : 'border border-white/10'}`}
                loading={index < 2 ? "eager" : "lazy"}
              />
            ) : (
              <div className={`w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center relative ${isLightMode ? 'border border-gray-100' : 'border border-white/10'}`}>
                <User className="w-6 h-6 text-primary/60" />
              </div>
            )
          ) : (
            <Image
              src={testimonial.image}
              alt={`${testimonial.name}'s profile picture`}
              width={48}
              height={48}
              className={`rounded-full relative ${isLightMode ? 'border border-gray-100' : 'border border-white/10'}`}
              loading={index < 2 ? "eager" : "lazy"}
              onError={() => setImgError(true)}
            />
          )}
        </div>
        <div className="ml-3">
          <h3 className={`font-medium text-sm ${isLightMode ? 'text-gray-800' : 'text-white'} group-hover:text-primary transition-colors duration-400`}>{testimonial.name}</h3>
          <p className={`text-xs ${isLightMode ? 'text-gray-500' : 'text-gray-400'} tracking-wide uppercase`}>{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
})

TestimonialCard.displayName = "TestimonialCard"

export function TestimonialsSection() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Only render client-side
  if (!mounted) {
    return (
      <section id="testimonials" className="py-24 relative overflow-hidden">
        <div className="container px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold tracking-tight sm:text-4xl md:text-6xl">
              What Our <span className="text-primary">Clients Say</span>
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-2xl p-7 border border-gray-200 dark:border-white/[0.06] h-64 animate-pulse bg-gray-100/50 dark:bg-white/[0.03]"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  // Determine if we're in light or dark mode
  const isLightMode = theme === 'light' || resolvedTheme === 'light';

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="container px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl font-heading font-bold tracking-tight sm:text-4xl md:text-6xl ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <div className="mt-6 mx-auto w-16 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        </motion.div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={testimonial.name} 
              testimonial={testimonial} 
              index={index} 
              isLightMode={isLightMode}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

