"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", registrations: 420 },
  { month: "Feb", registrations: 600 },
  { month: "Mar", registrations: 380 },
  { month: "Apr", registrations: 820 },
  { month: "May", registrations: 700 },
  { month: "Jun", registrations: 540 },
  { month: "Jul", registrations: 760 },
  { month: "Aug", registrations: 490 },
  { month: "Sep", registrations: 600 },
  { month: "Oct", registrations: 880 },
  { month: "Nov", registrations: 720 },
  { month: "Dec", registrations: 640 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-[#e8e5fa] bg-white px-3 py-2 text-[12px] shadow-sm">
        <p className="font-medium text-[#1a1040]">{label}</p>
        <p className="text-[#6c5ce7]">{payload[0].value.toLocaleString()} registrations</p>
      </div>
    );
  }
  return null;
}

export default function RegistrationsChart({ darkMode }: { darkMode?: boolean }) {
  return (
    <div
      className={`rounded-[10px] p-4 ${
        darkMode ? "bg-[#484554] border-none" : "bg-white border border-[#e8e5fa]"
      }`}
    >
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} barCategoryGap="10%">
          <CartesianGrid vertical={false} stroke={darkMode ? "#5a5766" : "#f0edf9"} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: darkMode ? "#ccc" : "#bbb" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: darkMode ? "#ccc" : "#bbb" }}
            tickFormatter={(v) => v.toLocaleString()}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: darkMode ? "#5a5766" : "#f4f3ff" }} />
          <Bar dataKey="registrations" fill="#b5adf5" radius={[4, 4, 0, 0]} activeBar={{ fill: "#8576FF" }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}