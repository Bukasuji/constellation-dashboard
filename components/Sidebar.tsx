"use client";

import Link from "next/link";
import { useState } from "react";
import { NavItem } from "@/types";
import { useTheme } from "@/app/contest/ThemeContext";
import {
  LayoutGrid,
  CalendarDays,
  Mic2,
  BarChart2,
  Bell,
  MessageSquare,
  Settings,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: "home", active: true },
  { label: "Events", href: "/", icon: "events" },
  { label: "Speakers", href: "/", icon: "speakers" },
  { label: "Reports", href: "/", icon: "reports" },
  {
    label: "Notifications",
    href: "/",
    icon: "notifications",
    badge: 2,
  },
  { label: "Messages", href: "/", icon: "messages" },
  { label: "Settings", href: "/", icon: "settings" },
];

const iconMap: Record<NavItem["icon"], React.ReactNode> = {
  home: <LayoutGrid size={16} />,
  events: <CalendarDays size={16} />,
  speakers: <Mic2 size={16} />,
  reports: <BarChart2 size={16} />,
  notifications: <Bell size={16} />,
  messages: <MessageSquare size={16} />,
  settings: <Settings size={16} />,
};

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <aside
      className={`hidden lg:flex min-h-full flex-col border-r border-[#e5e3fb] transition-all duration-200 ${
        collapsed ? "w-[64px] min-w-[64px]" : "w-[200px] min-w-[200px]"
      } ${darkMode ? "bg-[#484554] border-none" : "bg-white"}`}
    >
      {/* Logo section */}
      <div
        className={`flex items-center px-[18px] pb-6 pt-[18px] ${
          collapsed ? "justify-center" : "gap-2"
        }`}
      >
        <svg
          width="28"
          height="30"
          viewBox="0 0 26 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.23077 4.61539L12.168 10.9089L18.4615 13.8462L12.168 16.7834L9.23077 23.0769L6.29356 16.7834L0 13.8462L6.29356 10.9089L9.23077 4.61539Z"
            fill="#7839EE"
          />
          <path
            opacity="0.5"
            d="M11.5656 18.0742L15.2313 17.4435L17.3082 23.0769L19.3852 17.4435L25.3023 18.4615L21.4621 13.8462L25.3023 9.23077L19.3852 10.2488L17.3082 4.61539L15.2313 10.2488L11.5656 9.61813L12.168 10.9089L18.4615 13.8462L12.168 16.7834L11.5656 18.0742Z"
            fill="#7839EE"
          />
        </svg>
        {!collapsed && (
          <span
            className={`text-sm font-semibold ${
              darkMode ? "text-white" : "text-[#2d2060]"
            }`}
          >
            Constellation
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-[2px] px-2">
        {NAV_ITEMS.map((item) => {
          // Determine active styles
          const isActive = item.active;
          let linkClasses = `flex items-center rounded-lg py-[9px] text-[13px] transition-colors ${
            collapsed ? "justify-center px-2" : "justify-start gap-[10px] px-3"
          } `;

          if (isActive) {
            // Active item
            linkClasses += darkMode
              ? "bg-[#8576FF] font-medium text-white"
              : "bg-[#f4f3ff] font-medium text-[#6c5ce7]";
          } else {
            // Inactive item
            linkClasses += darkMode
              ? "text-white hover:bg-[#8576FF]"
              : "text-[#888] hover:bg-[#f4f3ff]";
          }

          // Icon color logic
          let iconColor = "";
          if (isActive) {
            iconColor = darkMode ? "text-white" : "text-[#6c5ce7]";
          } else {
            iconColor = darkMode ? "text-white" : "text-[#bbb]";
          }

          return (
            <Link key={item.label} href={item.href} className={linkClasses}>
              <span className={iconColor}>{iconMap[item.icon]}</span>
              {!collapsed && item.label}
              {!collapsed && item.badge && (
                <span className="ml-auto rounded-full bg-[#e74c3c] px-[6px] py-[1px] text-[10px] font-medium text-white">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        {/* Dark mode toggle */}
        <div
          className={`flex items-center rounded-lg py-[9px] text-[13px] transition-colors ${
            collapsed ? "justify-center px-2" : "justify-start gap-[10px] px-3"
          } ${
            darkMode
              ? "text-white hover:bg-[#8576FF]"
              : "text-[#888] hover:bg-[#f4f3ff]"
          }`}
        >
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className={`relative h-[15px] w-[28px] flex-shrink-0 rounded-full transition-colors duration-300 ${
              darkMode ? "bg-[#6c5ce7]" : "bg-[#ddd]"
            }`}
          >
            <span
              className="absolute top-[2px] h-[11px] w-[11px] rounded-full bg-white shadow-sm transition-transform duration-300"
              style={{
                transform: darkMode ? "translateX(1px)" : "translateX(-14px)",
              }}
            />
          </button>
          {!collapsed && <span>Dark mode</span>}
        </div>

        {/* Collapse/Expand button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`flex items-center rounded-lg py-[9px] text-[13px] transition-colors ${
            collapsed ? "justify-center px-2" : "justify-start gap-[10px] px-3"
          } ${
            darkMode
              ? "text-white hover:bg-[#8576FF]"
              : "text-[#aaa] hover:bg-[#f4f3ff]"
          }`}
        >
          {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
          {!collapsed && "Collapse"}
        </button>
      </nav>

      {/* Bottom user info */}
      <div className="px-[10px] pb-3 pt-1">
        <div
          className={`flex items-center rounded-lg py-[9px] transition-colors ${
            collapsed ? "justify-center" : "gap-2 px-3"
          } ${
            darkMode
              ? "text-white hover:bg-[#8576FF]"
              : "text-[#aaa] hover:bg-[#f4f3ff]"
          }`}
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c8c0f4] text-[11px] font-semibold text-[#4a3bbf]">
            SW
          </div>
          {!collapsed && (
            <div>
              <p
                className={`text-[11.5px] font-medium ${
                  darkMode ? "text-white" : "text-[#2d2060]"
                }`}
              >
                Samuel Wakili
              </p>
              <span
                className={`text-[10.5px] ${
                  darkMode ? "text-[#ccc]" : "text-[#aaa]"
                }`}
              >
                s.wakili@gmail.com
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}