"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePitchDeck } from "@/contexts/pitch-deck-context"

export function BottomNavigation() {
  const { sectionTitles, activeSection, setActiveSection } = usePitchDeck()

  const goToPrevious = () => {
    if (activeSection > 0) {
      setActiveSection(activeSection - 1)
    }
  }

  const goToNext = () => {
    if (activeSection < sectionTitles.length - 1) {
      setActiveSection(activeSection + 1)
    }
  }

  return (
    <div className="fixed bottom-1 left-1/2 transform -translate-x-1/2 z-40">
      <div className="flex items-center gap-4 bg-white/90 backdrop-blur-sm rounded-full px-0 py-0 shadow-lg border border-gray-200">
        {/* Previous Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={goToPrevious}
          disabled={activeSection === 0}
          className="h-8 w-8 rounded-full hover:bg-gray-100 disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {/* Tab Indicators */}
        <div className="flex items-center gap-2">
          {sectionTitles.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSection(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === activeSection ? "bg-blue-600 w-6" : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Next Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={goToNext}
          disabled={activeSection === sectionTitles.length - 1}
          className="h-8 w-8 rounded-full hover:bg-gray-100 disabled:opacity-50"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
