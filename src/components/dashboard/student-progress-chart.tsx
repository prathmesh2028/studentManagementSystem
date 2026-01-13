"use client"

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { grades, courses } from "@/lib/mock-data";

const studentId = '1';
const studentGrades = grades
  .filter(g => g.studentId === studentId)
  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  .map(g => ({
    date: new Date(g.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: (g.score / g.total) * 100,
    assignment: g.assignment,
    course: courses.find(c => c.id === g.courseId)?.code || 'N/A'
  }));

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--primary))",
  },
}

export default function StudentProgressChart() {
  return (
    <ChartContainer config={chartConfig} className="w-full h-[350px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={studentGrades}>
          <XAxis
            dataKey="date"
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
            domain={[60, 100]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
              content={({ active, payload, label }) =>
              active && payload && payload.length ? (
                  <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">
                          Assignment
                      </span>
                      <span className="font-bold text-muted-foreground">
                          {payload[0].payload.assignment}
                      </span>
                      </div>
                      <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">
                          Score
                      </span>
                      <span className="font-bold">
                          {payload[0].value?.toFixed(0)}%
                      </span>
                      </div>
                  </div>
                  </div>
              ) : null
              }
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={{
              r: 4,
              fill: "hsl(var(--primary))",
              stroke: "hsl(var(--background))",
              strokeWidth: 2
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
