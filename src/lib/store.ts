"use client";

import { Deal, Stage } from "./types";

const STORAGE_KEY = "dealflow_deals";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getDeals(): Deal[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Deal[];
  } catch {
    return [];
  }
}

export function saveDeals(deals: Deal[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
}

export function addDeal(
  deal: Omit<Deal, "id" | "dateAdded">
): Deal {
  const newDeal: Deal = {
    ...deal,
    id: generateId(),
    dateAdded: new Date().toISOString().split("T")[0],
  };
  const deals = getDeals();
  deals.push(newDeal);
  saveDeals(deals);
  return newDeal;
}

export function updateDeal(id: string, updates: Partial<Omit<Deal, "id">>): Deal | null {
  const deals = getDeals();
  const index = deals.findIndex((d) => d.id === id);
  if (index === -1) return null;
  deals[index] = { ...deals[index], ...updates };
  saveDeals(deals);
  return deals[index];
}

export function deleteDeal(id: string): boolean {
  const deals = getDeals();
  const filtered = deals.filter((d) => d.id !== id);
  if (filtered.length === deals.length) return false;
  saveDeals(filtered);
  return true;
}

export function moveDeal(id: string, newStage: Stage): Deal | null {
  return updateDeal(id, { stage: newStage });
}

export function exportDealsCSV(deals: Deal[]): string {
  const headers = [
    "Company Name",
    "Sector",
    "Stage",
    "Valuation",
    "Contact Person",
    "Date Added",
    "Notes",
  ];
  const rows = deals.map((d) => [
    d.companyName,
    d.sector,
    d.stage,
    d.valuation.toString(),
    d.contactPerson,
    d.dateAdded,
    `"${d.notes.replace(/"/g, '""')}"`,
  ]);
  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}
