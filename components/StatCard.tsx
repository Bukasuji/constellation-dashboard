import { Info, TrendingUp, TrendingDown } from "lucide-react";
import { StatCard as StatCardType } from "@/types";

interface StatCardProps {
  stat: StatCardType;
  darkMode?: boolean;
}

export default function StatCard({ stat, darkMode }: StatCardProps) {
  const isUp = stat.trend === "up";

  return (
    <div
      className={`rounded-[10px] p-4 ${
        darkMode
          ? "bg-[#484554] border-none"
          : "bg-white border border-[#e8e5fa]"
      }`}
    >
      <div
        className={`mb-[6px] flex items-center gap-1 font-semibold text-[11px] ${
          darkMode ? "text-white" : "text-[#64748B]"
        }`}
      >
        {stat.label}
        <Info size={11} className={darkMode ? "text-[#aaa]" : "text-[#ccc]"} />
      </div>
      <div
        className={`flex items-baseline gap-1 text-[20px] font-semibold ${
          darkMode ? "text-white" : "text-[#1a1040]"
        }`}
      >
        {stat.value}
        <span
          className={`ml-1 inline-flex items-center gap-[3px] rounded-[5px] px-[6px] py-[2px] text-[10px] font-medium ${
            isUp
              ? "bg-[#eafaf1] text-[#27ae60]"
              : "bg-[#fdecea] text-[#e74c3c]"
          }`}
        >
          {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {stat.change}
        </span>
      </div>
    </div>
  );
}