"use client"

import { usePitchDeck } from "@/contexts/pitch-deck-context"

export function Footer() {
  const { activeSection, totalSections } = usePitchDeck()

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 bg-gray-800 text-white">
      <div className="flex items-center justify-between px-80 py-3 text-sm">
        <span>© 2025 OanicAI</span>

        <span>
          Slide {activeSection + 1} of {totalSections} | Confidential
        </span>
      </div>
    </footer>
  )
}
