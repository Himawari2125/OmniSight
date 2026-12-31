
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

const visibilityData = [
  { month: "Jul", visibility: 32 },
  { month: "Aug", visibility: 38 },
  { month: "Sep", visibility: 35 },
  { month: "Oct", visibility: 44 },
  { month: "Nov", visibility: 51 },
  { month: "Dec", visibility: 64 },
];

export default function VisibilityChart() {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Visibility Trends</h3>
        <p className="mt-1 text-sm text-slate-400">
          Illustrative AI brand visibility over the last six months.
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={visibilityData}
            margin={{ top: 10, right: 15, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              domain={[0, 100]}
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              tickFormatter={(value: number) => `${value}%`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "8px",
                color: "#f8fafc",
              }}
              formatter={(value) => [`${value}%`, "Visibility"]}
            />

            <Line
              type="monotone"
              dataKey="visibility"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 4, fill: "#3b82f6" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Demo environment · Values are simulated, not measured platform data.
      </p>
    </section>
  );
}
