"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { name: "Jan", students: 186 },
  { name: "Feb", students: 205 },
  { name: "Mar", students: 237 },
  { name: "Apr", students: 203 },
  { name: "May", students: 259 },
  { name: "Jun", students: 265 },
  { name: "Jul", students: 289 },
  { name: "Aug", students: 298 },
  { name: "Sep", students: 312 },
  { name: "Oct", students: 324 },
  { name: "Nov", students: 310 },
  { name: "Dec", students: 340 },
]

const chartConfig = {
  students: {
    label: "Students",
    color: "hsl(var(--primary))",
  },
}

export default function OverviewChart() {
  return (
    <ChartContainer config={chartConfig} className="w-full h-[350px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis
            dataKey="name"
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip
            content={<ChartTooltipContent />}
            cursor={{ fill: "hsl(var(--muted))" }}
          />
          <Bar dataKey="students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
