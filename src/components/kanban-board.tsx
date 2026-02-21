"use client";

import { Deal, STAGES, Stage } from "@/lib/types";
import { PipelineColumn } from "./pipeline-column";

interface KanbanBoardProps {
  deals: Deal[];
  onMoveDeal: (dealId: string, stage: Stage) => void;
  onEditDeal: (deal: Deal) => void;
}

export function KanbanBoard({ deals, onMoveDeal, onEditDeal }: KanbanBoardProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 -mx-2 px-2">
      {STAGES.map((stage) => {
        const stageDeals = deals.filter((d) => d.stage === stage);
        return (
          <PipelineColumn
            key={stage}
            stage={stage}
            deals={stageDeals}
            onDrop={onMoveDeal}
            onEditDeal={onEditDeal}
          />
        );
      })}
    </div>
  );
}
