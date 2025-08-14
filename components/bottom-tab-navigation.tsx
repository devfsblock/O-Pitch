"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePitchDeck } from "@/contexts/pitch-deck-context"
import { cn } from "@/lib/utils"
import { useRef } from "react"

export function BottomTabNavigation() {
  const { sectionTitles, activeSection, navigateToSection } = usePitchDeck()
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -200, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: "smooth" })
    }
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg lg:hidden">
      <div className="flex items-center px-4 py-3">
        <Button variant="ghost" size="icon" onClick={scrollLeft} className="flex-shrink-0 mr-2">
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div ref={scrollRef} className="flex-1 overflow-x-auto horizontal-scroll">
          <div className="flex gap-2 px-2">
            {sectionTitles.map((title, index) => (
              <button
                key={index}
                onClick={() => navigateToSection(index)}
                className={cn(
                  "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 min-h-[44px] flex items-center",
                  activeSection === index
                    ? "bg-oanic-primary text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200",
                )}
              >
                <span className="whitespace-nowrap">
                  {index + 1}. {title}
                </span>
              </button>
            ))}
          </div>
        </div>

        <Button variant="ghost" size="icon" onClick={scrollRight} className="flex-shrink-0 ml-2">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
