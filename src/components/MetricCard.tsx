"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
  trendLabel?: string;
  accent?: "blue" | "green" | "red" | "yellow" | "gray";
}

const accentColors = {
  blue: "border-l-blue-500",
  green: "border-l-emerald-500",
  red: "border-l-red-500",
  yellow: "border-l-amber-500",
  gray: "border-l-gray-400",
};

const trendColors = {
  up: "text-emerald-600 bg-emerald-50",
  down: "text-red-600 bg-red-50",
  neutral: "text-gray-500 bg-gray-50",
};

export default function MetricCard({
  label,
  value,
  subtitle,
  trend,
  trendLabel,
  accent = "blue",
}: MetricCardProps) {
  return (
    <div
      className={`bg-white rounded-xl border border-gray-100 p-5 border-l-4 ${accentColors[accent]} shadow-sm`}
    >
      <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </p>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        {trend && trendLabel && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${trendColors[trend]}`}>
            {trend === "up" && <TrendingUp size={12} />}
            {trend === "down" && <TrendingDown size={12} />}
            {trend === "neutral" && <Minus size={12} />}
            {trendLabel}
          </div>
        )}
      </div>
    </div>
  );
}
