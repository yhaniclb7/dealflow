"use client";

import { STAGES, SECTORS, Stage, Sector } from "@/lib/types";

interface SearchBarProps {
  search: string;
  onSearchChange: (v: string) => void;
  stageFilter: Stage | "all";
  onStageFilterChange: (v: Stage | "all") => void;
  sectorFilter: Sector | "all";
  onSectorFilterChange: (v: Sector | "all") => void;
  onExport: () => void;
  onAddDeal: () => void;
}

export function SearchBar({
  search,
  onSearchChange,
  stageFilter,
  onStageFilterChange,
  sectorFilter,
  onSectorFilterChange,
  onExport,
  onAddDeal,
}: SearchBarProps) {
  const selectClass =
    "bg-surface border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent transition-colors";

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
      <div className="relative flex-1 w-full sm:w-auto">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search deals..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-surface border border-border rounded-lg pl-10 pr-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-accent transition-colors"
        />
      </div>

      <select
        value={stageFilter}
        onChange={(e) => onStageFilterChange(e.target.value as Stage | "all")}
        className={selectClass}
      >
        <option value="all">All Stages</option>
        {STAGES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        value={sectorFilter}
        onChange={(e) =>
          onSectorFilterChange(e.target.value as Sector | "all")
        }
        className={selectClass}
      >
        <option value="all">All Sectors</option>
        {SECTORS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <button
        onClick={onExport}
        className="flex items-center gap-1.5 px-3 py-2 text-sm text-zinc-400 hover:text-white border border-border hover:border-zinc-600 rounded-lg transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
        </svg>
        Export CSV
      </button>

      <button
        onClick={onAddDeal}
        className="flex items-center gap-1.5 bg-accent hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Deal
      </button>
    </div>
  );
}
