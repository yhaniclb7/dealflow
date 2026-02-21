"use client";

import { Deal, STAGES } from "@/lib/types";
import { formatCurrency } from "@/lib/format";

interface StatsBarProps {
  deals: Deal[];
}

export function StatsBar({ deals }: StatsBarProps) {
  const totalValue = deals.reduce((sum, d) => sum + d.valuation, 0);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      <div className="bg-surface border border-border rounded-xl p-4">
        <p className="text-xs text-zinc-500 uppercase tracking-wider">Total Deals</p>
        <p className="text-2xl font-bold mt-1">{deals.length}</p>
      </div>
      <div className="bg-surface border border-border rounded-xl p-4">
        <p className="text-xs text-zinc-500 uppercase tracking-wider">Pipeline Value</p>
        <p className="text-2xl font-bold mt-1 text-accent">{formatCurrency(totalValue)}</p>
      </div>
      {STAGES.map((stage) => {
        const count = deals.filter((d) => d.stage === stage).length;
        return (
          <div key={stage} className="bg-surface border border-border rounded-xl p-4">
            <p className="text-xs text-zinc-500 uppercase tracking-wider truncate">{stage}</p>
            <p className="text-2xl font-bold mt-1">{count}</p>
          </div>
        );
      })}
    </div>
  );
}
