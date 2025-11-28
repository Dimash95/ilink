"use client";

import { useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  TooltipItem,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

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
  const chartRef = useRef<any>(null);

  const chartData = {
    labels: data.map((d) => d.time),
    datasets: [
      {
        label: "Price",
        data: data.map((d) => d.price),
        fill: true,
        backgroundColor: (context: any) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, "rgba(236, 189, 116, 0.4)");
          gradient.addColorStop(1, "rgba(236, 189, 116, 0)");
          return gradient;
        },
        borderColor: "#ecbd74",
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: "#ecbd74",
        pointHoverBorderColor: "#fff",
        pointHoverBorderWidth: 2,
        tension: 0.4,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        mode: "index",
        intersect: false,
        backgroundColor: "#97FCA6",
        titleColor: "#000",
        bodyColor: "#000",
        borderColor: "#97FCA6",
        borderWidth: 0,
        padding: 8,
        displayColors: false,
        callbacks: {
          title: () => "",
          label: (context: TooltipItem<"line">) => {
            return context?.parsed?.y?.toFixed(2) || "";
          },
        },
      },
    },
    interaction: {
      mode: "index",
      intersect: false,
    },
    scales: {
      x: {
        display: true,
        grid: {
          display: false,
        },
        ticks: {
          color: "#666",
          font: {
            size: 11,
          },
          maxTicksLimit: 5,
          autoSkip: true,
          maxRotation: 0,
          minRotation: 0,
        },
      },
      y: {
        position: "right",
        grid: {
          display: false,
          color: "#2B2B2B",
          drawTicks: false,
        },
        ticks: {
          color: "#666",
          font: {
            size: 11,
          },
          maxTicksLimit: 5,
          autoSkip: true,
          callback: (value: any) => value.toFixed(2),
        },
        border: {
          display: false,
        },
      },
    },
    elements: {
      line: {
        borderWidth: 2,
      },
    },
  };

  // Плагин для горизонтальной линии
  const horizontalLinePlugin = {
    id: "horizontalLine",
    afterDraw: (chart: any) => {
      if (chart.tooltip?._active?.length) {
        const ctx = chart.ctx;
        const activePoint = chart.tooltip._active[0];
        const y = activePoint.element.y;
        const leftX = chart.scales.x.left;
        const rightX = chart.scales.x.right;

        ctx.save();
        ctx.beginPath();
        ctx.setLineDash([3, 3]);
        ctx.moveTo(leftX, y);
        ctx.lineTo(rightX, y);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#97FCA6";
        ctx.stroke();
        ctx.restore();
      }
    },
  };

  return (
    <div>
      <div className="relative bg-[#1b1b1b] rounded-lg mb-3 p-4">
        <div style={{ height: "320px" }}>
          <Line
            ref={chartRef}
            data={chartData}
            options={options}
            plugins={[horizontalLinePlugin]}
          />
        </div>

        {/* текст внутри графика */}
        <div className="absolute bottom-14 left-8 text-xs space-y-1 pointer-events-none text-[12px] z-10">
          <div className="opacity-25">
            <p>
              <span className="text-[#ff8001]">Dany</span>{" "}
              <span className="text-gray-600">Today at 12:33</span>
            </p>
            <p className="text-white">Opened Long 10X</p>
          </div>

          <div className="mt-2">
            <p>
              <span className="text-[#ff8001]">Gabriel</span>{" "}
              <span className="text-[#73767D]">Today at 12:45</span>
            </p>
            <p className="text-white">Opened Short 100X</p>
          </div>
        </div>
      </div>

      {/* интервалы */}
      <div className="flex justify-center gap-3 mb-4">
        {intervals.map((int) => (
          <button
            key={int}
            onClick={() => onIntervalChange(int)}
            className={`px-10 py-2 rounded-xl text-sm font-medium transition-colors ${
              interval === int
                ? "bg-[#29251f] border border-[#64402a] text-[#f4a42b]"
                : "bg-[#3D3D3D] text-white"
            }`}
          >
            {int}
          </button>
        ))}
      </div>
    </div>
  );
}
