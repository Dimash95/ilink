"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface PriceChartProps {
  data: Array<{ time: string; price: number }>;
  interval: string;
  onIntervalChange: (interval: string) => void;
}

export default function PriceChart({
  data,
  interval,
  onIntervalChange,
}: PriceChartProps) {
  const intervals = ["15S", "1M", "1H", "1D"];

  return (
    <div className="relative">
      {/* Icons - like and settings */}
      <div className="absolute top-4 right-4 flex gap-3 z-10">
        <button className="text-gray-600 hover:text-gray-400 text-xl">♡</button>
        <button className="text-gray-600 hover:text-gray-400 text-xl">⚙</button>
      </div>

      {/* Chart */}
      <div className="w-full h-[320px] mb-2 bg-[#0D0D0D] rounded-lg relative">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 20, right: 50, left: 10, bottom: 40 }}
          >
            <XAxis
              dataKey="time"
              stroke="#444"
              style={{ fontSize: "11px" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#444"
              style={{ fontSize: "11px" }}
              domain={["dataMin - 50", "dataMax + 50"]}
              orientation="right"
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2D2D2D",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontSize: "12px",
              }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#F5A623"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Trading activity inside chart */}
        <div className="absolute bottom-14 left-4 text-xs space-y-1">
          <p className="text-gray-600">
            <span className="text-orange-500">Dany</span>{" "}
            <span className="text-gray-700">Today at 12:33</span>
          </p>
          <p className="text-gray-400">Opened Long 10X</p>

          <p className="text-gray-600 mt-2">
            <span className="text-orange-500">Gabriel</span>{" "}
            <span className="text-gray-700">Today at 12:45</span>
          </p>
          <p className="text-gray-400">Opened Short 100X</p>
        </div>
      </div>

      {/* Time interval buttons */}
      <div className="flex justify-center gap-3 mb-4">
        {intervals.map((int) => (
          <button
            key={int}
            onClick={() => onIntervalChange(int)}
            className={`px-8 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              interval === int
                ? "bg-[#F5A623] text-black"
                : "bg-transparent text-gray-500 hover:text-gray-300"
            }`}
          >
            {int}
          </button>
        ))}
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mb-6">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === 1 ? "bg-[#F5A623]" : "bg-gray-700"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
