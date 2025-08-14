"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const tokenData = [
  { month: "Jan", staking: 15, labeling: 45, governance: 10, ecosystem: 30 },
  { month: "Feb", staking: 18, labeling: 42, governance: 12, ecosystem: 28 },
  { month: "Mar", staking: 22, labeling: 40, governance: 15, ecosystem: 23 },
  { month: "Apr", staking: 25, labeling: 38, governance: 17, ecosystem: 20 },
  { month: "May", staking: 28, labeling: 35, governance: 20, ecosystem: 17 },
  { month: "Jun", staking: 30, labeling: 33, governance: 22, ecosystem: 15 },
  { month: "Jul", staking: 32, labeling: 31, governance: 24, ecosystem: 13 },
  { month: "Aug", staking: 35, labeling: 29, governance: 26, ecosystem: 10 },
]

export function TokenEconomicsChart() {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={tokenData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <defs>
            <linearGradient id="colorStaking" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f6bfe" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#4f6bfe" stopOpacity={0.3} />
            </linearGradient>
            <linearGradient id="colorLabeling" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.3} />
            </linearGradient>
            <linearGradient id="colorGovernance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.3} />
            </linearGradient>
            <linearGradient id="colorEcosystem" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#64748b"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
            formatter={(value: number) => [`${value}%`, ""]}
            labelStyle={{ color: "#1a1a1a", fontWeight: "600" }}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            wrapperStyle={{ fontSize: "12px", color: "#64748b" }}
          />
          <Area
            type="monotone"
            dataKey="staking"
            stackId="1"
            stroke="#4f6bfe"
            fill="url(#colorStaking)"
            name="Staking Rewards"
          />
          <Area
            type="monotone"
            dataKey="labeling"
            stackId="1"
            stroke="#10b981"
            fill="url(#colorLabeling)"
            name="Labeling Rewards"
          />
          <Area
            type="monotone"
            dataKey="governance"
            stackId="1"
            stroke="#f59e0b"
            fill="url(#colorGovernance)"
            name="Governance"
          />
          <Area
            type="monotone"
            dataKey="ecosystem"
            stackId="1"
            stroke="#ef4444"
            fill="url(#colorEcosystem)"
            name="Ecosystem Fund"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
