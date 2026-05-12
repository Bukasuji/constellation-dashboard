"use client";

import { useTheme } from "@/app/contest/ThemeContext";
import StatCard from "@/components/StatCard";
import RegistrationsChart from "@/components/RegistrationsChart";
import NewsCard from "@/components/NewsCard";
import EventTable from "@/components/EventTable";
import MobileLayout from "@/components/MobileLayout";
import { StatCard as StatCardType } from "@/types";

const STATS: StatCardType[] = [
  { label: "Total Events", value: "100,000", change: "+6%", trend: "up" },
  { label: "Active Speakers", value: "25", change: "-42%", trend: "down" },
  { label: "Total Registrations", value: "300", change: "+6%", trend: "up" },
  { label: "Total Revenue", value: "$500,000", change: "+6%", trend: "up" },
];

export default function DashboardPage() {
  const { darkMode } = useTheme();

  const mainContent = (
    <main
      className={`overflow-y-auto p-4 sm:p-6 md:p-7 ${
        darkMode ? "bg-[#383544]" : "bg-white"
      }`}
    >
      <h1
        className={`mb-4 text-base font-semibold sm:mb-5 sm:text-lg ${
          darkMode ? "text-white" : "text-[#1a1040]"
        }`}
      >
        Welcome! here&apos;s your summary
      </h1>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[14px]">
        {STATS.map((stat) => (
          <StatCard key={stat.label} stat={stat} darkMode={darkMode} />
        ))}
      </div>

      <h3
        className={`mb-1 pt-1 text-[18px] font-medium sm:text-[13px] ${
          darkMode ? "text-white" : "text-[#1a1040]"
        }`}
      >
        Event Registrations per month
      </h3>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:mb-[22px] lg:grid-cols-2 lg:gap-2">
        <RegistrationsChart darkMode={darkMode} />
        <NewsCard />
      </div>

      <h3
        className={`text-[12px] font-semibold sm:text-[13px] ${
          darkMode ? "text-white" : "text-[#1a1040]"
        }`}
      >
        Event History
      </h3>

      <div className="mt-2 overflow-x-auto">
        <EventTable darkMode={darkMode} />
      </div>
    </main>
  );

  return (
    <>
      <MobileLayout>{mainContent}</MobileLayout>
      <div
        className={`hidden lg:flex lg:flex-1 lg:flex-col overflow-y-auto ${
          darkMode ? "bg-[#383544]" : "bg-[#f4f3ff]"
        }`}
      >
        {mainContent}
      </div>
    </>
  );
}