
"use client";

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

interface Trend {
  date: string;
  visibility: number;
}

interface VisibilityChartProps {
  data: Trend[];
}

export default function VisibilityChart({
  data,
}: VisibilityChartProps) {
  return (
    <Card
      title="Visibility Trends"
      description="Illustrative AI brand visibility over the last 7 days."
      contentClassName="pt-3"
    >
      <div className="h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
              vertical={false}
            />

            <XAxis
              dataKey="date"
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
