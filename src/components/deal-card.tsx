"use client";

import { Deal } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/format";
import { DragEvent } from "react";

interface DealCardProps {
  deal: Deal;
  onEdit: (deal: Deal) => void;
}

const sectorColors: Record<string, string> = {
  SaaS: "bg-blue-500/15 text-blue-400",
  Fintech: "bg-green-500/15 text-green-400",
  Healthcare: "bg-pink-500/15 text-pink-400",
  "AI/ML": "bg-purple-500/15 text-purple-400",
  Consumer: "bg-orange-500/15 text-orange-400",
  Climate: "bg-emerald-500/15 text-emerald-400",
  Infrastructure: "bg-yellow-500/15 text-yellow-400",
  "Crypto/Web3": "bg-cyan-500/15 text-cyan-400",
  Other: "bg-zinc-500/15 text-zinc-400",
};

export function DealCard({ deal, onEdit }: DealCardProps) {
  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData("text/plain", deal.id);
    e.dataTransfer.effectAllowed = "move";
    (e.target as HTMLElement).classList.add("deal-card-dragging");
  };

  const handleDragEnd = (e: DragEvent<HTMLDivElement>) => {
    (e.target as HTMLElement).classList.remove("deal-card-dragging");
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => onEdit(deal)}
      className="bg-[#0a0a0a] border border-border rounded-xl p-4 cursor-grab active:cursor-grabbing hover:border-zinc-600 transition-all group"
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-medium text-sm leading-snug">{deal.companyName}</h4>
        <span className="text-xs text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          Edit
        </span>
      </div>

      <div className="flex items-center gap-2 mt-2.5">
        <span
          className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
            sectorColors[deal.sector] || sectorColors.Other
          }`}
        >
          {deal.sector}
        </span>
      </div>

      {deal.valuation > 0 && (
        <p className="text-sm font-semibold text-accent mt-3">
          {formatCurrency(deal.valuation)}
        </p>
      )}

      {deal.contactPerson && (
        <p className="text-xs text-zinc-500 mt-2 truncate">
          {deal.contactPerson}
        </p>
      )}

      <p className="text-[11px] text-zinc-600 mt-2">
        {formatDate(deal.dateAdded)}
      </p>
    </div>
  );
}
