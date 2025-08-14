"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const adoptionData = [
  { quarter: "Q1 2025", users: 1000, cumulative: 1000 },
  { quarter: "Q2 2025", users: 2500, cumulative: 3500 },
  { quarter: "Q3 2025", users: 5000, cumulative: 8500 },
  { quarter: "Q4 2025", users: 8500, cumulative: 17000 },
  { quarter: "Q1 2026", users: 15000, cumulative: 32000 },
  { quarter: "Q2 2026", users: 25000, cumulative: 57000 },
  { quarter: "Q3 2026", users: 40000, cumulative: 97000 },
  { quarter: "Q4 2026", users: 60000, cumulative: 157000 },
  { quarter: "Q1 2027", users: 85000, cumulative: 242000 },
  { quarter: "Q2 2027", users: 115000, cumulative: 357000 },
]

export function AdoptionCurveChart() {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={adoptionData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <defs>
            <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f6bfe" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#4f6bfe" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="quarter" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#64748b"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
            formatter={(value: number) => [`${value.toLocaleString()}`, "Active Users"]}
            labelStyle={{ color: "#1a1a1a", fontWeight: "600" }}
          />
          <Area
            type="monotone"
            dataKey="cumulative"
            stroke="#4f6bfe"
            strokeWidth={2}
            fillUrl="#colorUsers"
            fill="url(#colorUsers)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
