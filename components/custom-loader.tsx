"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"

interface CustomLoaderProps {
  onComplete: () => void
}

export function CustomLoader({ onComplete }: CustomLoaderProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const increment = Math.random() * 12 + 8
        const newProgress = Math.min(prev + increment, 100)

        if (newProgress >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 800)
          return 100
        }
        return newProgress
      })
    }, 150)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="fixed inset-0 z-50 bg-gradient-to-br from-green-900 via-green-800 to-green-700 flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/5 rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-white/10 rounded-full animate-pulse delay-300" />
        <div className="absolute bottom-1/4 left-1/3 w-24 h-24 bg-white/5 rounded-full animate-pulse delay-700" />
        <div className="absolute bottom-1/3 right-1/3 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-500" />
      </div>

      <div className="text-center text-white max-w-md mx-auto px-6 relative z-10">
        {/* Custom Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          {/* Logo Container */}
          <div className="w-32 h-32 mx-auto mb-6 relative">
            <div className="w-full h-full bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-2xl">
              <Image
                src="/assets/img45.png"
                alt="Wildflow Logo"
                width={80}
                height={80}
                className="rounded-full"
                loading="lazy"
              />
            </div>
            {/* Animated Ring */}
            <motion.div
              className="absolute inset-0 border-2 border-white/30 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
          </div>
        </motion.div>

        {/* Progress Bar Only */}
        <div className="mb-8">
          <div className="w-full bg-white/20 rounded-full h-3 mb-4 overflow-hidden backdrop-blur-sm">
            <motion.div
              className="h-full bg-gradient-to-r from-white via-green-100 to-white rounded-full shadow-lg"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
