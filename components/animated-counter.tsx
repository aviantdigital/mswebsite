"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "react-intersection-observer"
import { motion, useAnimation } from "framer-motion"

interface AnimatedCounterProps {
  end: number
  duration: number
  label: string
}

export function AnimatedCounter({ end, duration, label }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const countRef = useRef(0)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const controls = useAnimation()

  useEffect(() => {
    if (inView) {
      const startTime = Date.now()
      const timer = setInterval(() => {
        const timePassed = Date.now() - startTime
        const progress = Math.min(timePassed / duration, 1)
        const currentCount = Math.floor(end * progress)

        if (currentCount !== countRef.current) {
          countRef.current = currentCount
          setCount(currentCount)
        }

        if (progress === 1) {
          clearInterval(timer)
        }
      }, 16)

      controls.start({ opacity: 1, y: 0 })

      return () => clearInterval(timer)
    }
  }, [inView, end, duration, controls])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl font-bold text-primary">{count}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </motion.div>
  )
}

