"use client"

import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePitchDeck } from "@/contexts/pitch-deck-context"
import Image from "next/image"

export function NavigationHeader() {
  const { sectionTitles, activeSection, toggleSidebar, isSidebarOpen } = usePitchDeck()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#4F6BFE] text-white shadow-lg"> {/* Updated header color */}
      <div className="flex items-center justify-between px-6 py-2">
        <Button variant="ghost" size="lg" onClick={toggleSidebar} className="p-0 m-0 text-white hover:bg-white/10">
          {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        <div className="flex items-center gap-92">
          <div className="flex items-center gap-3">
            <Image src="/oanic-white-08.png" alt="OanicAI" width={130} height={80} className="object-contain" />
          </div>
          <span className="hidden md:block font-heading font-semibold text-lg">{sectionTitles[activeSection]}</span>
        </div>

        {/* Right side spacer to balance layout */}
        <div className="w-10" />
      </div>
    </header>
  )
}
