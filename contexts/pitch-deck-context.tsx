"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

interface PitchDeckContextType {
  activeSection: number
  setActiveSection: (section: number) => void
  totalSections: number
  sectionTitles: string[]
  navigateToSection: (section: number) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
}

const sectionTitles = [
  "Introduction",
  "Problem Statement",
  "The Solution",
  "Market Opportunity",
  "Business Model",
  // "Traction & Metrics",
  // "Technology Stack",
  "Competitive Analysis",
  // "Financial Projections",
    "Go-to-Market Strategy",
  "Founders",
  "Next Steps"

  // "Investment Ask",
]

const PitchDeckContext = createContext<PitchDeckContextType | undefined>(undefined)

export function PitchDeckProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const navigateToSection = useCallback((section: number) => {
    if (section >= 0 && section < sectionTitles.length) {
      setActiveSection(section)
    }
  }, [])

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev)
  }, [])

  return (
    <PitchDeckContext.Provider
      value={{
        activeSection,
        setActiveSection,
        totalSections: sectionTitles.length,
        sectionTitles,
        navigateToSection,
        sidebarOpen,
        setSidebarOpen,
        toggleSidebar,
      }}
    >
      {children}
    </PitchDeckContext.Provider>
  )
}

export function usePitchDeck() {
  const context = useContext(PitchDeckContext)
  if (context === undefined) {
    throw new Error("usePitchDeck must be used within a PitchDeckProvider")
  }
  return context
}
