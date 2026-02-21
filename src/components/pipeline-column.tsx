"use client";

import { DragEvent, useState } from "react";
import { Deal, Stage } from "@/lib/types";
import { DealCard } from "./deal-card";

interface PipelineColumnProps {
  stage: Stage;
  deals: Deal[];
  onDrop: (dealId: string, stage: Stage) => void;
  onEditDeal: (deal: Deal) => void;
}

const stageAccent: Record<Stage, string> = {
  Sourced: "bg-zinc-500",
  "First Meeting": "bg-blue-500",
  "Due Diligence": "bg-yellow-500",
  "Term Sheet": "bg-purple-500",
  Closed: "bg-green-500",
};

export function PipelineColumn({
  stage,
  deals,
  onDrop,
  onEditDeal,
}: PipelineColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const dealId = e.dataTransfer.getData("text/plain");
    if (dealId) {
      onDrop(dealId, stage);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col min-w-[280px] w-[280px] rounded-xl transition-colors ${
        isDragOver ? "bg-accent/5 ring-1 ring-accent/20" : ""
      }`}
    >
      <div className="flex items-center gap-2.5 px-3 py-3 sticky top-0 z-10">
        <div className={`w-2 h-2 rounded-full ${stageAccent[stage]}`} />
        <h3 className="text-sm font-medium text-zinc-300">{stage}</h3>
        <span className="text-xs text-zinc-600 bg-surface border border-border rounded-full px-2 py-0.5">
          {deals.length}
        </span>
      </div>

      <div className="flex flex-col gap-2.5 px-1.5 pb-4 flex-1 min-h-[200px]">
        {deals.map((deal) => (
          <DealCard key={deal.id} deal={deal} onEdit={onEditDeal} />
        ))}
        {deals.length === 0 && (
          <div className="flex-1 flex items-center justify-center min-h-[120px] border border-dashed border-border/50 rounded-xl">
            <p className="text-xs text-zinc-600">Drop deals here</p>
          </div>
        )}
      </div>
    </div>
  );
}
