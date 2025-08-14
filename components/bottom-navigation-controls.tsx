"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePitchDeck } from "@/contexts/pitch-deck-context"
import { cn } from "@/lib/utils"

export function BottomNavigationControls() {
  const { activeSection, totalSections, navigateToSection } = usePitchDeck()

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

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40">
      <div className="flex items-center gap-4 bg-white/95 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 px-6 py-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={goToPrevious}
          disabled={activeSection === 0}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Back</span>
        </Button>

        <div className="flex items-center gap-2">
          {Array.from({ length: totalSections }).map((_, index) => (
            <button
              key={index}
              onClick={() => navigateToSection(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-200",
                activeSection === index ? "bg-blue-600 w-6" : "bg-gray-300 hover:bg-gray-400",
              )}
            />
          ))}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={goToNext}
          disabled={activeSection === totalSections - 1}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 disabled:opacity-50"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
