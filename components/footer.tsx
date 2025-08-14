"use client"

import { usePitchDeck } from "@/contexts/pitch-deck-context"

export function Footer() {
  const { activeSection, totalSections } = usePitchDeck()

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 bg-gray-800 text-white">
      <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-80 py-3 text-sm"> {/* Made footer content responsive */}
        <span className="mb-2 md:mb-0">© 2025 OanicAI</span>

        <span>
          Slide {activeSection + 1} of {totalSections} | Confidential
        </span>
      </div>
    </footer>
  )
}
