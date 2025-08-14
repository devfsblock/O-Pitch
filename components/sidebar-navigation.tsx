"use client"

import { usePitchDeck } from "@/contexts/pitch-deck-context"
import { cn } from "@/lib/utils"

export function SidebarNavigation() {
  const { sectionTitles, activeSection, navigateToSection, sidebarOpen, setSidebarOpen } = usePitchDeck()

  return (
    <>
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <nav
        className={cn(
          "fixed left-0 top-16 bottom-0 z-30 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out border-r border-gray-200",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex-1 p-4">
            <div className="space-y-1">
              {sectionTitles.map((title, index) => (
                <button
                  key={index}
                  onClick={() => {
                    navigateToSection(index)
                    if (window.innerWidth < 1024) {
                      setSidebarOpen(false)
                    }
                  }}
                  className={cn(
                    "w-full text-left p-3 rounded-lg transition-all duration-200 group",
                    activeSection === index
                      ? "bg-oanic-primary text-white shadow-md"
                      : "hover:bg-gray-50 text-gray-700 hover:text-oanic-primary",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold",
                        activeSection === index
                          ? "bg-white/20 text-white"
                          : "bg-oanic-primary/10 text-oanic-primary group-hover:bg-oanic-primary group-hover:text-white",
                      )}
                    >
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium">{title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
