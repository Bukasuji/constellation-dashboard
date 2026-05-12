"use client";

import { useState, useMemo, useCallback } from "react";
import { Search, Download, MoreVertical, ChevronDown, ChevronRight } from "lucide-react";
import { DashboardEvent, EventStatus } from "@/types";

const EVENTS: DashboardEvent[] = [
  { id: "1", name: "Cloud Innovation Summit", date: "2024-10-15", speaker: "Jane Doe", status: "Completed" },
  { id: "2", name: "Blockchain Revolution Conference", date: "2024-11-05", speaker: "Dr. Peter Smith", status: "In Progress" },
  { id: "3", name: "AI in Healthcare Symposium", date: "2024-12-01", speaker: "Dr. Aisha Malik", status: "Completed" },
  { id: "4", name: "Future of Fintech Forum", date: "2024-10-25", speaker: "John Lee", status: "Completed" },
  { id: "5", name: "Data Analytics in Business", date: "2024-11-12", speaker: "Rachel Moore", status: "Completed" },
  { id: "6", name: "Sustainable Energy Expo", date: "2024-09-28", speaker: "Prof. Alan Green", status: "Completed" },
  { id: "7", name: "Web3 Interfaces Workshop", date: "2024-10-10", speaker: "Kevin Adams", status: "In Progress" },
  { id: "8", name: "Cybersecurity for Startups", date: "2024-11-19", speaker: "Emily Zhang", status: "Completed" },
  { id: "9", name: "Smart Cities Forum", date: "2024-10-18", speaker: "Dr. Maria Hernandez", status: "In Progress" },
  { id: "10", name: "Tech Safari Mixer", date: "2024-09-30", speaker: "Guest Panel", status: "In Progress" },
];

const ROWS_PER_PAGE_DEFAULT = 10;
const ROWS_OPTIONS = [5, 10, 20, 50];

function StatusPill({ status }: { status: EventStatus }) {
  const isCompleted = status === "Completed";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-[9px] py-[3px] text-[11px] font-medium ${
        isCompleted
          ? "bg-[#eafaf1] text-[#27ae60]"
          : "bg-[#eaf0fb] text-[#2980e8]"
      }`}
    >
      <span
        className={`h-[5px] w-[5px] rounded-full ${
          isCompleted ? "bg-[#27ae60]" : "bg-[#2980e8]"
        }`}
      />
      {status}
    </span>
  );
}

export default function EventTable({ darkMode }: { darkMode?: boolean }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Filter & sort states
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [nameFilter, setNameFilter] = useState("");
  const [sortOrder, setSortOrder] = useState<"recent" | "oldest">("recent");
  const [rowsPerPage, setRowsPerPage] = useState(ROWS_PER_PAGE_DEFAULT);

  // Open dropdown state (only one open at a time)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = useCallback(
    (dropdown: string) => {
      setOpenDropdown((prev) => (prev === dropdown ? null : dropdown));
    },
    []
  );

  // Derived unique values for filters
  const uniqueMonths = useMemo(() => {
    const months = new Set(EVENTS.map((e) => e.date.substring(0, 7))); // "YYYY-MM"
    return Array.from(months).sort();
  }, []);

  const uniqueStatuses = useMemo(() => Array.from(new Set(EVENTS.map((e) => e.status))), []);
  const uniqueNames = useMemo(() => EVENTS.map((e) => e.name), []);

  // Filtered and sorted data
  const filtered = useMemo(() => {
    let data = EVENTS.filter(
      (e) =>
        (e.name.toLowerCase().includes(search.toLowerCase()) ||
          e.speaker.toLowerCase().includes(search.toLowerCase())) &&
        (dateFilter === "" || e.date.startsWith(dateFilter)) &&
        (statusFilter === "" || e.status === statusFilter) &&
        (nameFilter === "" || e.name === nameFilter)
    );

    // Sort
    if (sortOrder === "recent") {
      data = [...data].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else {
      data = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }

    return data;
  }, [search, dateFilter, statusFilter, nameFilter, sortOrder]);

  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const paginated = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Reset page when filters change
  const resetPage = useCallback(() => setPage(1), []);

  return (
    <div className={`rounded-[10px] ${darkMode ? "" : ""}`}>
      {/* ========== MOBILE HEADER ========== */}
      <div className="mb-4 space-y-3 sm:hidden">
        {/* Search */}
        <div className="relative w-full">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#ccc]" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              resetPage();
            }}
            className={`w-full rounded-[2px] py-[5px] pl-7 pr-3 text-[12px] outline-none focus:border-[#6c5ce7] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#555] border border-[#e0dcf8]"
            }`}
          />
        </div>

        {/* Date dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("mobile-date")}
            className={`flex w-full items-center justify-center gap-1 rounded-[2px] px-[10px] py-[5px] text-[12px] hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#666] border border-[#e0dcf8]"
            }`}
          >
            Date <span className="text-[10px]">▾</span>
          </button>
          {openDropdown === "mobile-date" && (
            <div
              className={`absolute z-10 mt-1 w-full rounded-md shadow-lg ${
                darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
              }`}
            >
              <button
                className={`block w-full px-4 py-2 text-left text-[12px] ${
                  dateFilter === "" ? "font-semibold" : ""
                } hover:bg-[#f4f3ff]`}
                onClick={() => {
                  setDateFilter("");
                  setOpenDropdown(null);
                  resetPage();
                }}
              >
                All Dates
              </button>
              {uniqueMonths.map((month) => (
                <button
                  key={month}
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    dateFilter === month ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setDateFilter(month);
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  {month}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("mobile-status")}
            className={`flex w-full items-center justify-center gap-1 rounded-[2px] px-[10px] py-[5px] text-[12px] hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#666] border border-[#e0dcf8]"
            }`}
          >
            Status <span className="text-[10px]">▾</span>
          </button>
          {openDropdown === "mobile-status" && (
            <div
              className={`absolute z-10 mt-1 w-full rounded-md shadow-lg ${
                darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
              }`}
            >
              <button
                className={`block w-full px-4 py-2 text-left text-[12px] ${
                  statusFilter === "" ? "font-semibold" : ""
                } hover:bg-[#f4f3ff]`}
                onClick={() => {
                  setStatusFilter("");
                  setOpenDropdown(null);
                  resetPage();
                }}
              >
                All Statuses
              </button>
              {uniqueStatuses.map((status) => (
                <button
                  key={status}
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    statusFilter === status ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setStatusFilter(status);
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Name dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("mobile-name")}
            className={`flex w-full items-center justify-center gap-1 rounded-[2px] px-[10px] py-[5px] text-[12px] hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#666] border border-[#e0dcf8]"
            }`}
          >
            Name <span className="text-[10px]">▾</span>
          </button>
          {openDropdown === "mobile-name" && (
            <div
              className={`absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md shadow-lg ${
                darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
              }`}
            >
              <button
                className={`block w-full px-4 py-2 text-left text-[12px] ${
                  nameFilter === "" ? "font-semibold" : ""
                } hover:bg-[#f4f3ff]`}
                onClick={() => {
                  setNameFilter("");
                  setOpenDropdown(null);
                  resetPage();
                }}
              >
                All Names
              </button>
              {uniqueNames.map((name) => (
                <button
                  key={name}
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    nameFilter === name ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setNameFilter(name);
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sort row */}
        <div className="flex items-center justify-between">
          <span className={`text-[13.5px] ${darkMode ? "text-white" : "text-[#555]"}`}>Sort:</span>
          <div className="relative">
            <button
              onClick={() => toggleDropdown("mobile-sort")}
              className={`flex items-center gap-1 rounded-[2px] py-2 px-2 text-[12px] ${
                darkMode
                  ? "bg-[#484554] text-white border-none"
                  : "bg-white text-[#888] border border-[#e0dcf8]"
              }`}
            >
              {sortOrder === "recent" ? "Most Recent" : "Oldest"}
              <span className="text-[10px]">▾</span>
            </button>
            {openDropdown === "mobile-sort" && (
              <div
                className={`absolute right-0 z-10 mt-1 w-36 rounded-md shadow-lg ${
                  darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
                }`}
              >
                <button
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    sortOrder === "recent" ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setSortOrder("recent");
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  Most Recent
                </button>
                <button
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    sortOrder === "oldest" ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setSortOrder("oldest");
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  Oldest
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action row */}
        <div className="flex items-center justify-between">
          <div
            className={`rounded-[2px] px-[8px] pt-[8px] ${
              darkMode ? "bg-[#484554] border-none" : "bg-white border border-[#e0dcf8]"
            }`}
          >
            <button className="text-[#ccc] hover:text-[#888]">
              <MoreVertical size={16} />
            </button>
          </div>
          <button
            className={`flex items-center gap-1 rounded-[7px] p-[8px] text-[11.5px] hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#666] border border-[#e0dcf8]"
            }`}
          >
            <Download size={12} /> Export
          </button>
        </div>
      </div>

      {/* ========== DESKTOP HEADER ========== */}
      <div className={`mb-4 hidden flex-wrap items-center gap-[10px] sm:flex ${darkMode ? "" : ""}`}>
        {/* Search */}
        <div className="relative max-w-[180px] flex-1">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#ccc]" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              resetPage();
            }}
            className={`w-full rounded-[2px] py-[5px] pl-7 pr-3 text-[12px] outline-none focus:border-[#6c5ce7] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#555] border border-[#e0dcf8]"
            }`}
          />
        </div>

        {/* Date filter */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("date")}
            className={`flex items-center gap-1 rounded-[2px] px-[10px] py-[5px] text-[12px] hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#666] border border-[#e0dcf8]"
            }`}
          >
            Date <span className="text-[10px]">▾</span>
          </button>
          {openDropdown === "date" && (
            <div
              className={`absolute left-0 z-10 mt-1 w-40 rounded-md shadow-lg ${
                darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
              }`}
            >
              <button
                className={`block w-full px-4 py-2 text-left text-[12px] ${
                  dateFilter === "" ? "font-semibold" : ""
                } hover:bg-[#f4f3ff]`}
                onClick={() => {
                  setDateFilter("");
                  setOpenDropdown(null);
                  resetPage();
                }}
              >
                All Dates
              </button>
              {uniqueMonths.map((month) => (
                <button
                  key={month}
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    dateFilter === month ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setDateFilter(month);
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  {month}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status filter */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("status")}
            className={`flex items-center gap-1 rounded-[2px] px-[10px] py-[5px] text-[12px] hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#666] border border-[#e0dcf8]"
            }`}
          >
            Status <span className="text-[10px]">▾</span>
          </button>
          {openDropdown === "status" && (
            <div
              className={`absolute left-0 z-10 mt-1 w-40 rounded-md shadow-lg ${
                darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
              }`}
            >
              <button
                className={`block w-full px-4 py-2 text-left text-[12px] ${
                  statusFilter === "" ? "font-semibold" : ""
                } hover:bg-[#f4f3ff]`}
                onClick={() => {
                  setStatusFilter("");
                  setOpenDropdown(null);
                  resetPage();
                }}
              >
                All Statuses
              </button>
              {uniqueStatuses.map((status) => (
                <button
                  key={status}
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    statusFilter === status ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setStatusFilter(status);
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Name filter */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("name")}
            className={`flex items-center gap-1 rounded-[2px] px-[10px] py-[5px] text-[12px] hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#666] border border-[#e0dcf8]"
            }`}
          >
            Name <span className="text-[10px]">▾</span>
          </button>
          {openDropdown === "name" && (
            <div
              className={`absolute left-0 z-10 mt-1 max-h-48 w-52 overflow-y-auto rounded-md shadow-lg ${
                darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
              }`}
            >
              <button
                className={`block w-full px-4 py-2 text-left text-[12px] ${
                  nameFilter === "" ? "font-semibold" : ""
                } hover:bg-[#f4f3ff]`}
                onClick={() => {
                  setNameFilter("");
                  setOpenDropdown(null);
                  resetPage();
                }}
              >
                All Names
              </button>
              {uniqueNames.map((name) => (
                <button
                  key={name}
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    nameFilter === name ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setNameFilter(name);
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>

        <span className={`text-[13.5px] font-semibold ${darkMode ? "text-white" : "text-black"}`}>
          Displaying {filtered.length} results
        </span>

        {/* Sort dropdown */}
        <div className="ml-auto flex items-center gap-2">
          <span className={`p-2 text-[13.5px] ${darkMode ? "text-white" : ""}`}>Sort:</span>
          <div className="relative">
            <button
              onClick={() => toggleDropdown("sort")}
              className={`flex items-center gap-1 rounded-[1px] px-2 py-1.5 text-[12px] ${
                darkMode
                  ? "bg-[#484554] text-white border-none"
                  : "bg-white text-[#888] border border-[#e0dcf8]"
              }`}
            >
              {sortOrder === "recent" ? "Most Recent" : "Oldest"}
              <span className="text-[10px]">▾</span>
            </button>
            {openDropdown === "sort" && (
              <div
                className={`absolute right-0 z-10 mt-1 w-36 rounded-md shadow-lg ${
                  darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
                }`}
              >
                <button
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    sortOrder === "recent" ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setSortOrder("recent");
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  Most Recent
                </button>
                <button
                  className={`block w-full px-4 py-2 text-left text-[12px] ${
                    sortOrder === "oldest" ? "font-semibold" : ""
                  } hover:bg-[#f4f3ff]`}
                  onClick={() => {
                    setSortOrder("oldest");
                    setOpenDropdown(null);
                    resetPage();
                  }}
                >
                  Oldest
                </button>
              </div>
            )}
          </div>
        </div>

        <div
          className={`rounded-[2px] px-[8px] pt-[6px] ${
            darkMode ? "bg-[#484554] border-none" : "bg-white border border-[#e0dcf8]"
          }`}
        >
          <button className="text-[#ccc] hover:text-[#888]">
            <MoreVertical size={16} />
          </button>
        </div>

        <button
          className={`flex items-center gap-1 rounded-[2px] p-[6px] text-[11.5px] hover:bg-[#f4f3ff] ${
            darkMode
              ? "bg-[#484554] text-white border-none"
              : "bg-white text-[#666] border border-[#e0dcf8]"
          }`}
        >
          <Download size={12} /> Export
        </button>
      </div>

      {/* ========== TABLE / LIST ========== */}
      {/* Desktop Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className={`${darkMode ? "bg-[#6A6676] border-none" : "bg-[#f7f5ff] border border-[#f0edf9]"}`}>
              {["Event Name", "Date", "Speaker", "Status"].map((h) => (
                <th
                  key={h}
                  className={`py-[16px] pl-[16px] text-left text-[11px] font-medium ${
                    darkMode ? "text-white" : "text-[#64748B]"
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((event) => (
              <tr
                key={event.id}
                className={`last:border-none transition-colors ${
                  darkMode
                    ? "bg-[#484554] text-white hover:bg-[#5b5770]"
                    : "bg-white text-[#333] hover:bg-[#faf9ff]"
                }`}
              >
                <td className="py-[9px] pl-[10px] text-[12px]">{event.name}</td>
                <td className={`py-[9px] pl-[10px] text-[12px] ${darkMode ? "text-gray-300" : "text-[#888]"}`}>
                  {event.date}
                </td>
                <td className="py-[9px] pl-[10px] text-[12px]">{event.speaker}</td>
                <td className="py-[9px] pl-[10px]">
                  <StatusPill status={event.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile List */}
      <div className="sm:hidden">
        <div className="space-y-3">
          {paginated.map((event) => {
            const isExpanded = expandedId === event.id;
            return (
              <div
                key={event.id}
                className={`rounded-lg ${
                  darkMode ? "bg-[#484554] text-white border-none" : "bg-white border border-[#e5e3fb]"
                }`}
              >
                <div
                  className="flex cursor-pointer items-center justify-between p-3"
                  onClick={() => toggleExpand(event.id)}
                >
                  <div className="flex-1">
                    <div className={`text-sm font-medium ${darkMode ? "text-white" : "text-[#1a1040]"}`}>
                      {event.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusPill status={event.status} />
                    {isExpanded ? (
                      <ChevronDown size={16} className="text-[#6c5ce7]" />
                    ) : (
                      <ChevronRight size={16} className={darkMode ? "text-gray-400" : "text-[#aaa]"} />
                    )}
                  </div>
                </div>
                {isExpanded && (
                  <div
                    className={`grid grid-cols-2 gap-2 border-t p-3 text-xs ${
                      darkMode
                        ? "bg-[#3b3846] border-[#5a5766]"
                        : "bg-[#faf9ff] border-[#e5e3fb]"
                    }`}
                  >
                    <div>
                      <span className={darkMode ? "text-gray-400" : "text-[#aaa]"}>Speaker</span>
                      <p className={`font-medium ${darkMode ? "text-white" : "text-[#1a1040]"}`}>
                        {event.speaker}
                      </p>
                    </div>
                    <div>
                      <span className={darkMode ? "text-gray-400" : "text-[#aaa]"}>Date</span>
                      <p className={`font-medium ${darkMode ? "text-white" : "text-[#1a1040]"}`}>
                        {event.date}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination + Show rows */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        {/* Page controls */}
        <div className="flex items-center gap-[5px]">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={`flex h-[26px] w-[26px] items-center justify-center rounded-[6px] text-[12px] disabled:opacity-40 hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#555] border border-[#e0dcf8]"
            }`}
          >
            ‹
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`flex h-[26px] w-[26px] items-center justify-center rounded-full text-[12px] transition-colors ${
                page === p
                  ? "border-none bg-[#6c5ce7] text-white"
                  : darkMode
                  ? "bg-[#484554] text-white border-none hover:bg-[#5b5770]"
                  : "bg-white text-[#555] border border-[#e0dcf8] hover:bg-[#f4f3ff]"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={`flex h-[26px] w-[26px] items-center justify-center rounded-[6px] text-[12px] disabled:opacity-40 hover:bg-[#f4f3ff] ${
              darkMode
                ? "bg-[#484554] text-white border-none"
                : "bg-white text-[#555] border border-[#e0dcf8]"
            }`}
          >
            ›
          </button>
        </div>

        {/* Show rows dropdown */}
        <div className="flex items-center gap-2">
          <span className={`text-[11.5px] ${darkMode ? "text-gray-300" : "text-[#888]"}`}>Show: </span>
          <div className="relative">
            <button
              onClick={() => toggleDropdown("rows")}
              className={`flex items-center gap-1 rounded-[2px] px-[8px] py-[4px] text-[12px] ${
                darkMode
                  ? "bg-[#484554] text-white border-none"
                  : "bg-white text-[#888] border border-[#e0dcf8]"
              }`}
            >
              {rowsPerPage} rows <span className="text-[10px]">▾</span>
            </button>
            {openDropdown === "rows" && (
              <div
                className={`absolute bottom-full mb-1 w-24 rounded-md shadow-lg ${
                  darkMode ? "bg-[#484554] text-white" : "bg-white text-[#555] border border-[#e0dcf8]"
                }`}
              >
                {ROWS_OPTIONS.map((option) => (
                  <button
                    key={option}
                    className={`block w-full px-4 py-2 text-left text-[12px] ${
                      rowsPerPage === option ? "font-semibold" : ""
                    } hover:bg-[#f4f3ff]`}
                    onClick={() => {
                      setRowsPerPage(option);
                      setOpenDropdown(null);
                      resetPage();
                    }}
                  >
                    {option} rows
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}