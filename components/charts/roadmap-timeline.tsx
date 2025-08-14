"use client"

import { motion } from "framer-motion"
import { CheckCircle, Circle, Clock } from "lucide-react"

const roadmapData = [
  {
    quarter: "Q1 2025",
    title: "Foundation",
    status: "in-progress",
    items: ["Platform MVP Launch", "Initial Token Distribution", "Core Team Expansion", "Beta User Onboarding"],
  },
  {
    quarter: "Q2 2025",
    title: "Growth",
    status: "planned",
    items: ["Multi-Chain Integration", "Advanced AI Models", "Partnership Program", "Mobile App Launch"],
  },
  {
    quarter: "Q3 2025",
    title: "Scale",
    status: "planned",
    items: ["Enterprise Solutions", "NFT Marketplace", "Governance Launch", "Global Expansion"],
  },
  {
    quarter: "Q4 2025",
    title: "Innovation",
    status: "planned",
    items: ["AI-Generated Datasets", "Cross-Platform APIs", "Advanced Analytics", "Community DAO"],
  },
  {
    quarter: "Q1 2026",
    title: "Expansion",
    status: "future",
    items: ["Global Partnerships", "Industry Verticals", "Research Initiatives", "Ecosystem Growth"],
  },
]

export function RoadmapTimeline() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-6 w-6 text-green-500" />
      case "in-progress":
        return <Clock className="h-6 w-6 text-oanic-primary" />
      default:
        return <Circle className="h-6 w-6 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-green-500 bg-green-50"
      case "in-progress":
        return "border-oanic-primary bg-oanic-primary/5"
      default:
        return "border-gray-300 bg-gray-50"
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>

        {roadmapData.map((phase, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative flex items-start mb-12 last:mb-0"
          >
            {/* Timeline dot */}
            <div className="absolute left-5 top-2 z-10 bg-white p-1 rounded-full">{getStatusIcon(phase.status)}</div>

            {/* Content */}
            <div className="ml-20 w-full">
              <div className={`p-6 rounded-lg border-2 ${getStatusColor(phase.status)}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading font-bold text-xl text-oanic-dark">{phase.quarter}</h3>
                  <span className="text-sm font-semibold text-oanic-primary bg-oanic-primary/10 px-3 py-1 rounded-full">
                    {phase.title}
                  </span>
                </div>
                <ul className="space-y-2">
                  {phase.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-oanic-primary rounded-full flex-shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
