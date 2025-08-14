"use client"

import type React from "react"

import { useEffect, useRef, useCallback, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePitchDeck } from "@/contexts/pitch-deck-context"
import { cn } from "@/lib/utils"

interface HorizontalScrollContainerProps {
  children: React.ReactNode[]
}

export function HorizontalScrollContainer({ children }: HorizontalScrollContainerProps) {
  const { activeSection, navigateToSection, totalSections } = usePitchDeck()
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionsRef = useRef<HTMLDivElement[]>([])
  const touchStartX = useRef<number>(0)
  const touchEndX = useRef<number>(0)
  const touchStartY = useRef<number>(0)
  const touchEndY = useRef<number>(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Scroll to active section
  const scrollToSection = useCallback((sectionIndex: number) => {
    if (containerRef.current && sectionsRef.current[sectionIndex]) {
      const container = containerRef.current
      const section = sectionsRef.current[sectionIndex]
      const scrollLeft = section.offsetLeft

      container.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      })
    }
  }, [])

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (isMobile) return

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault()
          if (activeSection > 0) {
            navigateToSection(activeSection - 1)
          }
          break
        case "ArrowRight":
          event.preventDefault()
          if (activeSection < totalSections - 1) {
            navigateToSection(activeSection + 1)
          }
          break
        case "Home":
          event.preventDefault()
          navigateToSection(0)
          break
        case "End":
          event.preventDefault()
          navigateToSection(totalSections - 1)
          break
      }
    },
    [activeSection, navigateToSection, totalSections, isMobile],
  )

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.targetTouches[0].clientX
    touchStartY.current = event.targetTouches[0].clientY
  }

  const handleTouchMove = (event: React.TouchEvent) => {
    touchEndX.current = event.targetTouches[0].clientX
    touchEndY.current = event.targetTouches[0].clientY
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return

    const deltaX = touchStartX.current - touchEndX.current
    const deltaY = touchStartY.current - touchEndY.current
    const minSwipeDistance = 75

    // Only trigger horizontal navigation if horizontal swipe is dominant
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
      const isLeftSwipe = deltaX > 0
      const isRightSwipe = deltaX < 0

      if (isLeftSwipe && activeSection < totalSections - 1) {
        navigateToSection(activeSection + 1)
      }
      if (isRightSwipe && activeSection > 0) {
        navigateToSection(activeSection - 1)
      }
    }
  }

  // Navigation functions
  const goToPrevious = () => {
    if (activeSection > 0) {
      navigateToSection(activeSection - 1)
    }
  }

  const goToNext = () => {
    if (activeSection < totalSections - 1) {
      navigateToSection(activeSection + 1)
    }
  }

  // Effects
  useEffect(() => {
    scrollToSection(activeSection)
  }, [activeSection, scrollToSection])

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      // Allow normal scrolling on mobile devices
      if (isMobile) return

      const target = event.target as HTMLElement
      const activeElement = sectionsRef.current[activeSection]

      if (activeElement && !activeElement.contains(target)) {
        event.preventDefault()
      }
    }

    document.addEventListener("wheel", handleWheel, { passive: false })
    return () => document.removeEventListener("wheel", handleWheel)
  }, [activeSection, isMobile])

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Arrow Controls - Hidden on mobile */}
      <AnimatePresence>
        {activeSection > 0 && !isMobile && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="fixed left-4 top-1/2 -translate-y-1/2 z-30"
          >
            <Button
              onClick={goToPrevious}
              size="icon"
              className="w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg border border-gray-200"
            >
              <ChevronLeft className="h-6 w-6 text-oanic-primary" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeSection < totalSections - 1 && !isMobile && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-4 top-1/2 -translate-y-1/2 z-30"
          >
            <Button
              onClick={goToNext}
              size="icon"
              className="w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg border border-gray-200"
            >
              <ChevronRight className="h-6 w-6 text-oanic-primary" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Indicator - Responsive positioning */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 hidden sm:block">
        <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-gray-200">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSections }).map((_, index) => (
              <button
                key={index}
                onClick={() => navigateToSection(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300 touch-manipulation",
                  activeSection === index ? "bg-oanic-primary w-6" : "bg-gray-300 hover:bg-gray-400",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="fixed top-16 left-1/2 -translate-x-1/2 z-30 sm:hidden">
        <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-lg border border-gray-200">
          <div className="flex items-center gap-1">
            {Array.from({ length: totalSections }).map((_, index) => (
              <button
                key={index}
                onClick={() => navigateToSection(index)}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-all duration-300 touch-manipulation min-w-[6px] min-h-[6px]",
                  activeSection === index ? "bg-oanic-primary w-4" : "bg-gray-300",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={containerRef}
        className="flex h-full horizontal-scroll overflow-x-auto overflow-y-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ scrollSnapType: isMobile ? "x mandatory" : "none" }}
      >
        {children.map((child, index) => (
          <motion.div
            key={index}
            ref={(el) => {
              if (el) sectionsRef.current[index] = el
            }}
            className={cn(
              "flex-shrink-0 w-screen h-full",
              activeSection === index ? "overflow-y-auto" : "overflow-y-hidden",
            )}
            style={{ scrollSnapAlign: isMobile ? "start" : "none" }}
            initial={{ opacity: 0.7 }}
            animate={{
              opacity: activeSection === index ? 1 : 0.7,
              scale: activeSection === index ? 1 : isMobile ? 1 : 0.95,
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {child}
          </motion.div>
        ))}
      </div>

      {/* Section Counter - Responsive positioning */}
      <div className="fixed bottom-4 right-4 z-30 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-lg border border-gray-200">
        <span className="text-xs sm:text-sm font-medium text-oanic-gray">
          {activeSection + 1} / {totalSections}
        </span>
      </div>
    </div>
  )
}
