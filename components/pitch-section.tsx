"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface PitchSectionProps {
  children: React.ReactNode
  className?: string
  background?: "light" | "dark" | "gradient" | "primary"
}

export function PitchSection({ children, className, background = "light" }: PitchSectionProps) {
  const backgroundClasses = {
    light: "bg-oanic-light",
    dark: "bg-oanic-dark text-white",
    gradient: "bg-gradient-to-br from-oanic-primary to-oanic-accent text-white",
    primary: "bg-oanic-primary text-white",
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "min-h-screen flex flex-col justify-center items-center p-4 sm:p-6 md:p-8 lg:p-16 mb-8 sm:mb-12",
        "safe-area-inset-bottom safe-area-inset-top",
        backgroundClasses[background],
        className,
      )}
    >
      <div className="max-w-6xl mx-auto w-full space-y-6 sm:space-y-8 md:space-y-12">{children}</div>
    </motion.section>
  )
}
