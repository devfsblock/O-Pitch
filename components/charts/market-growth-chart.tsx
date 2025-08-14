"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const marketData = [
  { year: "2023", market: 2.1, projected: 2.1 },
  { year: "2024", market: 2.8, projected: 2.8 },
  { year: "2025", market: 3.7, projected: 3.7 },
  { year: "2026", market: 4.9, projected: 4.9 },
  { year: "2027", market: 6.4, projected: 6.4 },
  { year: "2028", market: 8.3, projected: 8.3 },
  { year: "2029", market: 10.7, projected: 10.7 },
  { year: "2030", market: 13.8, projected: 13.8 },
]

export function MarketGrowthChart() {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={marketData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="year" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#64748b"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value}B`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
            formatter={(value: number) => [`$${value}B`, "Market Size"]}
            labelStyle={{ color: "#1a1a1a", fontWeight: "600" }}
          />
          <Line
            type="monotone"
            dataKey="market"
            stroke="#4f6bfe"
            strokeWidth={3}
            dot={{ fill: "#4f6bfe", strokeWidth: 2, r: 6 }}
            activeDot={{ r: 8, stroke: "#4f6bfe", strokeWidth: 2, fill: "white" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
