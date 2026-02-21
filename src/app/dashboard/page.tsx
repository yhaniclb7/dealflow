"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { Deal, Stage, Sector } from "@/lib/types";
import { exportDealsCSV } from "@/lib/store";
import { useDeals } from "@/lib/use-deals";
import { StatsBar } from "@/components/stats-bar";
import { SearchBar } from "@/components/search-bar";
import { KanbanBoard } from "@/components/kanban-board";
import { DealModal } from "@/components/deal-modal";

export default function DashboardPage() {
  const { deals, loaded, addDeal, editDeal, removeDeal, moveDeal } = useDeals();
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<Stage | "all">("all");
  const [sectorFilter, setSectorFilter] = useState<Sector | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      const matchesSearch =
        !search ||
        deal.companyName.toLowerCase().includes(search.toLowerCase()) ||
        deal.contactPerson.toLowerCase().includes(search.toLowerCase()) ||
        deal.notes.toLowerCase().includes(search.toLowerCase());
      const matchesStage = stageFilter === "all" || deal.stage === stageFilter;
      const matchesSector =
        sectorFilter === "all" || deal.sector === sectorFilter;
      return matchesSearch && matchesStage && matchesSector;
    });
  }, [deals, search, stageFilter, sectorFilter]);

  const handleExport = useCallback(() => {
    const csv = exportDealsCSV(filteredDeals);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dealflow-export-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [filteredDeals]);

  const handleEditDeal = useCallback((deal: Deal) => {
    setEditingDeal(deal);
    setModalOpen(true);
  }, []);

  const handleOpenNew = useCallback(() => {
    setEditingDeal(null);
    setModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setEditingDeal(null);
  }, []);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-border/50 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl z-20">
        <div className="max-w-[1600px] mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            <span className="text-accent">Deal</span>Flow
          </Link>
          <span className="text-xs text-zinc-600">
            {deals.length} deal{deals.length !== 1 ? "s" : ""} tracked
          </span>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        {/* Stats */}
        <StatsBar deals={deals} />

        {/* Search & Actions */}
        <SearchBar
          search={search}
          onSearchChange={setSearch}
          stageFilter={stageFilter}
          onStageFilterChange={setStageFilter}
          sectorFilter={sectorFilter}
          onSectorFilterChange={setSectorFilter}
          onExport={handleExport}
          onAddDeal={handleOpenNew}
        />

        {/* Kanban */}
        <KanbanBoard
          deals={filteredDeals}
          onMoveDeal={moveDeal}
          onEditDeal={handleEditDeal}
        />
      </main>

      {/* Modal */}
      <DealModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onSave={addDeal}
        onUpdate={editDeal}
        onDelete={removeDeal}
        editingDeal={editingDeal}
      />
    </div>
  );
}
