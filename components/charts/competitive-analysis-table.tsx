"use client"

import { Check, X, Star } from "lucide-react"

const competitorData = [
  {
    feature: "Learn-to-Earn Model",
    oanic: true,
    labelbox: false,
    scaleai: false,
    kotwel: false,
    codatta: true, // Added Codatta with learn-to-earn capabilities
  },
  {
    feature: "Blockchain Integration",
    oanic: true,
    labelbox: false,
    scaleai: false,
    kotwel: false,
    codatta: true, // Added Codatta with blockchain integration
  },
  {
    feature: "Multi-Stage Validation",
    oanic: true,
    labelbox: true,
    scaleai: true,
    kotwel: false,
    codatta: true, // Added Codatta with validation features
  },
  {
    feature: "NFT Datasets",
    oanic: true,
    labelbox: false,
    scaleai: false,
    kotwel: false,
    codatta: false, // Added Codatta without NFT datasets
  },
  {
    feature: "Token Rewards",
    oanic: true,
    labelbox: false,
    scaleai: false,
    kotwel: false,
    codatta: true, // Added Codatta with token rewards
  },
  {
    feature: "AI-Powered Matching",
    oanic: true,
    labelbox: true,
    scaleai: true,
    kotwel: true,
    codatta: false, // Added Codatta without AI-powered matching
  },
  {
    feature: "Quality Assurance",
    oanic: true,
    labelbox: true,
    scaleai: true,
    kotwel: true,
    codatta: true, // Added Codatta with quality assurance
  },
  {
    feature: "Cost Reduction",
    oanic: "70%",
    labelbox: "30%",
    scaleai: "25%",
    kotwel: "40%",
    codatta: "45%", // Added Codatta cost reduction estimate
  },
  {
    feature: "Accuracy Rate",
    oanic: "99.5%",
    labelbox: "95%",
    scaleai: "97%",
    kotwel: "92%",
    codatta: "88%", // Added Codatta accuracy rate
  },
]

export function CompetitiveAnalysisTable() {
  const renderCell = (value: boolean | string, isOanic = false) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className={`h-5 w-5 ${isOanic ? "text-oanic-primary" : "text-green-500"}`} />
      ) : (
        <X className="h-5 w-5 text-red-500" />
      )
    }
    return <span className={`font-semibold ${isOanic ? "text-oanic-primary" : "text-gray-700"}`}>{value}</span>
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse bg-white rounded-lg shadow-lg overflow-hidden">
        <thead>
          <tr className="bg-gray-50">
            <th className="text-left p-4 font-heading font-semibold text-gray-900">Feature</th>
            <th className="text-center p-4 font-heading font-semibold text-oanic-primary bg-oanic-primary/5">
              <div className="flex items-center justify-center gap-2">
                <Star className="h-4 w-4 fill-current" />
                OanicAI
              </div>
            </th>
            <th className="text-center p-4 font-heading font-semibold text-gray-700">Labelbox</th>
            <th className="text-center p-4 font-heading font-semibold text-gray-700">Scale AI</th>
            <th className="text-center p-4 font-heading font-semibold text-gray-700">Kotwel</th>
            <th className="text-center p-4 font-heading font-semibold text-gray-700">Codatta</th>
          </tr>
        </thead>
        <tbody>
          {competitorData.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
              <td className="p-4 font-medium text-gray-900">{row.feature}</td>
              <td className="p-4 text-center bg-oanic-primary/5">{renderCell(row.oanic, true)}</td>
              <td className="p-4 text-center">{renderCell(row.labelbox)}</td>
              <td className="p-4 text-center">{renderCell(row.scaleai)}</td>
              <td className="p-4 text-center">{renderCell(row.kotwel)}</td>
              <td className="p-4 text-center">{renderCell(row.codatta)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
