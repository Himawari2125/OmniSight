
"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import Card from "@/components/ui/Card";

const chartData = {
  "7D": [
    { month: "Mon", visibility: 55 },
    { month: "Tue", visibility: 58 },
    { month: "Wed", visibility: 54 },
    { month: "Thu", visibility: 61 },
    { month: "Fri", visibility: 59 },
    { month: "Sat", visibility: 63 },
    { month: "Sun", visibility: 64 },
  ],
  "30D": [
    { month: "Week 1", visibility: 48 },
    { month: "Week 2", visibility: 53 },
    { month: "Week 3", visibility: 59 },
    { month: "Week 4", visibility: 64 },
  ],
  "3M": [
    { month: "Oct", visibility: 44 },
    { month: "Nov", visibility: 51 },
    { month: "Dec", visibility: 64 },
  ],
  "6M": [
    { month: "Jul", visibility: 32 },
    { month: "Aug", visibility: 38 },
    { month: "Sep", visibility: 35 },
    { month: "Oct", visibility: 44 },
    { month: "Nov", visibility: 51 },
    { month: "Dec", visibility: 64 },
  ],
};

type DateRange = keyof typeof chartData;

export default function VisibilityChart() {
  const [selectedRange, setSelectedRange] = useState<DateRange>("6M");

  const visibilityData = chartData[selectedRange];

  return (
    <Card
      title="Visibility Trends"
      description="Illustrative AI brand visibility over time."
      action={
        <div
          className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
          aria-label="Chart date range"
        >
          {(["7D", "30D", "3M", "6M"] as DateRange[]).map((range) => (
            <button
              key={range}
              type="button"
              aria-pressed={selectedRange === range}
              onClick={() => setSelectedRange(range)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                selectedRange === range
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      }
      contentClassName="pt-3"
    >
      <div className="h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={visibilityData}
            margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              dy={8}
            />

            <YAxis
              domain={[0, 100]}
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(value: number) => `${value}%`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "10px",
                color: "#0f172a",
                boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
              }}
              labelStyle={{
                color: "#64748b",
                fontWeight: 600,
                marginBottom: "4px",
              }}
              formatter={(value) => [`${value}%`, "Visibility"]}
            />

            <Line
              type="monotone"
              dataKey="visibility"
              name="Visibility"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: "#2563eb",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 7,
                fill: "#2563eb",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-4 text-xs leading-5 text-slate-400">
        Demo environment · Values are simulated, not measured platform data.
      </p>
    </Card>
  );
}
