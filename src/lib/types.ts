export const STAGES = [
  "Sourced",
  "First Meeting",
  "Due Diligence",
  "Term Sheet",
  "Closed",
] as const;

export type Stage = (typeof STAGES)[number];

export const SECTORS = [
  "SaaS",
  "Fintech",
  "Healthcare",
  "AI/ML",
  "Consumer",
  "Climate",
  "Infrastructure",
  "Crypto/Web3",
  "Other",
] as const;

export type Sector = (typeof SECTORS)[number];

export interface Deal {
  id: string;
  companyName: string;
  sector: Sector;
  stage: Stage;
  valuation: number;
  notes: string;
  contactPerson: string;
  dateAdded: string;
}
