"use client"

import type React from "react"
import { usePitchDeck } from "@/contexts/pitch-deck-context"

interface VerticalSectionContainerProps {
  children: React.ReactNode[]
}

export function VerticalSectionContainer({ children }: VerticalSectionContainerProps) {
  const { activeSection } = usePitchDeck()

  return <div className="h-screen overflow-y-auto">{children[activeSection]}</div>
}
