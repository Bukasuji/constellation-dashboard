"use client";

import { useState } from "react";
import {
  Menu,
  X,
  CalendarDays,
  Mic2,
  BarChart2,
  User,
  Bell,
  MessageSquare,
  Settings,
  LayoutGrid,
} from "lucide-react";
import { useTheme } from "../app/contest/ThemeContext";
import { usePathname } from "next/navigation";

const DRAWER_ITEMS = [
  { label: "Home", href: "/", icon: LayoutGrid },
  { label: "Events", href: "/dashboard/events", icon: CalendarDays },
  { label: "Speakers", href: "/dashboard/speakers", icon: Mic2 },
  { label: "Reports", href: "/dashboard/reports", icon: BarChart2 },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell, badge: 2 },
  { label: "Messages", href: "/dashboard/messages", icon: MessageSquare },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

const BOTTOM_NAV_ITEMS = [
  { label: "Home", href: "/", icon: LayoutGrid },
  { label: "Events", href: "/dashboard/events", icon: CalendarDays },
  { label: "Speakers", href: "/dashboard/speakers", icon: Mic2 },
  { label: "Reports", href: "/dashboard/reports", icon: BarChart2 },
  { label: "Profile", href: "/dashboard/profile", icon: User },
];

export default function MobileLayout({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();
  const pathname = usePathname();

  return (
    <div
      className={`${
        darkMode ? "bg-[#383544]" : "bg-[#f4f3ff]"
      } flex h-screen flex-col lg:hidden`}
    >
      {/* Top bar */}
      <div
        className={`sticky top-0 z-20 flex items-center justify-between border-b px-4 py-3 ${
          darkMode ? "border-[#5a5766] bg-[#484554]" : "border-[#e5e3fb] bg-white"
        }`}
      >
        <div className="flex items-center gap-2">
          <svg width="24" height="26" viewBox="0 0 26 28" fill="none">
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
          <span
            className={`text-sm font-semibold ${
              darkMode ? "text-white" : "text-[#2d2060]"
            }`}
          >
            Constellation
          </span>
        </div>
        <button
          onClick={() => setDrawerOpen(true)}
          className={darkMode ? "text-white" : "text-[#2d2060]"}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Full screen Drawer */}
      {drawerOpen && (
        <div
          className={`fixed inset-0 z-50 flex flex-col ${
            darkMode ? "bg-[#484554]" : "bg-white"
          }`}
        >
          {/* Drawer header — logo + close */}
          <div
            className={`flex items-center justify-between border-b px-[18px] py-[18px] ${
              darkMode ? "border-[#5a5766]" : "border-[#e5e3fb]"
            }`}
          >
            <div className="flex items-center gap-2">
              <svg width="24" height="26" viewBox="0 0 26 28" fill="none">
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
              <span
                className={`text-sm font-semibold ${
                  darkMode ? "text-white" : "text-[#2d2060]"
                }`}
              >
                Constellation
              </span>
            </div>
            <button
              onClick={() => setDrawerOpen(false)}
              className={darkMode ? "text-white" : "text-[#2d2060]"}
            >
              <X size={24} />
            </button>
          </div>

          {/* Drawer nav items */}
          <nav className="flex flex-col gap-[2px] px-3 pt-3">
            {DRAWER_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => setDrawerOpen(false)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-[11px] text-left text-[14px] transition-colors focus:outline-none ${
                  item.label === "Home"
                    ? "bg-[#f4f3ff] font-medium text-[#6c5ce7]"
                    : `hover:bg-[#f4f3ff] ${darkMode ? "text-white" : "text-[#888]"}`
                }`}
              >
                <span
                  className={
                    item.label === "Home"
                      ? "text-[#6c5ce7]"
                      : darkMode
                      ? "text-white"
                      : "text-[#bbb]"
                  }
                >
                  <item.icon size={18} />
                </span>
                {item.label}
                {item.badge && (
                  <span className="ml-auto rounded-full bg-[#e74c3c] px-[6px] py-[1px] text-[10px] font-medium text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}

            {/* Dark mode row — slider acts as the icon (no extra spacer) */}
            <div
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-[11px] text-[14px] ${
                darkMode ? "text-white" : "text-[#888]"
              }`}
            >
              <button
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                className={`relative h-[15px] w-[28px] flex-shrink-0 rounded-full transition-colors duration-300 focus:outline-none ${
                  darkMode ? "bg-[#6c5ce7]" : "bg-[#ddd]"
                }`}
              >
                <span
                  className={`absolute top-[2px] h-[11px] w-[11px] rounded-full bg-white shadow-sm transition-transform duration-300 ${
                    darkMode ? "translate-x-[1px]" : "translate-x-[-12px]"
                  }`}
                />
              </button>
              <span>Dark mode</span>
            </div>
          </nav>

          {/* Bottom user info inside drawer */}
          <div
            className={` px-[18px] pb-4 pt-4 ${
              darkMode ? "border-[#5a5766]" : "border-[#f0eef9]"
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8c0f4] text-[11px] font-semibold text-[#4a3bbf]">
                SW
              </div>
              <div>
                <p
                  className={`text-[12px] font-medium ${
                    darkMode ? "text-white" : "text-[#2d2060]"
                  }`}
                >
                  Samuel Wakili
                </p>
                <span
                  className={`text-[11px] ${
                    darkMode ? "text-[#ccc]" : "text-[#aaa]"
                  }`}
                >
                  s.wakili@gmail.com
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto">{children}</div>

      {/* Bottom navigation */}
      <div
        className={`sticky bottom-0 z-20 w-full border-t px-2 py-1 ${
          darkMode ? "border-[#5a5766] bg-[#484554]" : "border-[#e5e3fb] bg-white"
        }`}
      >
        <div className="flex justify-around">
          {BOTTOM_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <button
                key={item.label}
                className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs transition-colors focus:outline-none ${
                  isActive
                    ? "text-[#6c5ce7]"
                    : darkMode
                    ? "text-white"
                    : "text-[#888]"
                }`}
              >
                {/* Purple top border for active */}
                {isActive && (
                  <span className="absolute inset-x-0 top-0 h-[2.5px] rounded-full bg-[#6c5ce7]" />
                )}
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}