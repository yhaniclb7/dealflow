"use client";

import { useState, useEffect } from "react";
import { Deal, STAGES, SECTORS, Stage, Sector } from "@/lib/types";

interface DealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (deal: Omit<Deal, "id" | "dateAdded">) => void;
  onUpdate?: (id: string, deal: Partial<Omit<Deal, "id">>) => void;
  onDelete?: (id: string) => void;
  editingDeal?: Deal | null;
}

export function DealModal({
  isOpen,
  onClose,
  onSave,
  onUpdate,
  onDelete,
  editingDeal,
}: DealModalProps) {
  const [companyName, setCompanyName] = useState("");
  const [sector, setSector] = useState<Sector>("SaaS");
  const [stage, setStage] = useState<Stage>("Sourced");
  const [valuation, setValuation] = useState("");
  const [notes, setNotes] = useState("");
  const [contactPerson, setContactPerson] = useState("");

  useEffect(() => {
    if (editingDeal) {
      setCompanyName(editingDeal.companyName);
      setSector(editingDeal.sector);
      setStage(editingDeal.stage);
      setValuation(editingDeal.valuation.toString());
      setNotes(editingDeal.notes);
      setContactPerson(editingDeal.contactPerson);
    } else {
      setCompanyName("");
      setSector("SaaS");
      setStage("Sourced");
      setValuation("");
      setNotes("");
      setContactPerson("");
    }
  }, [editingDeal, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dealData = {
      companyName: companyName.trim(),
      sector,
      stage,
      valuation: parseFloat(valuation) || 0,
      notes: notes.trim(),
      contactPerson: contactPerson.trim(),
    };

    if (editingDeal && onUpdate) {
      onUpdate(editingDeal.id, dealData);
    } else {
      onSave(dealData);
    }
    onClose();
  };

  const handleDelete = () => {
    if (editingDeal && onDelete) {
      onDelete(editingDeal.id);
      onClose();
    }
  };

  const inputClass =
    "w-full bg-[#0a0a0a] border border-border rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors";
  const labelClass = "block text-sm text-zinc-400 mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-surface border border-border rounded-2xl w-full max-w-lg mx-4 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold">
            {editingDeal ? "Edit Deal" : "Add New Deal"}
          </h2>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className={labelClass}>Company Name *</label>
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Acme Corp"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Sector</label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value as Sector)}
                className={inputClass}
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Stage</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as Stage)}
                className={inputClass}
              >
                {STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Valuation ($)</label>
              <input
                type="number"
                value={valuation}
                onChange={(e) => setValuation(e.target.value)}
                placeholder="10000000"
                min="0"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Contact Person</label>
              <input
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="Jane Doe"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Key observations, next steps..."
              rows={3}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            {editingDeal && onDelete && (
              <button
                type="button"
                onClick={handleDelete}
                className="text-sm text-red-400 hover:text-red-300 transition-colors mr-auto"
              >
                Delete deal
              </button>
            )}
            <div className={`flex items-center gap-3 ${editingDeal ? "" : "ml-auto"}`}>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!companyName.trim()}
                className="px-5 py-2 bg-accent hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
              >
                {editingDeal ? "Save Changes" : "Add Deal"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
