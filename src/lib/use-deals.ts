"use client";

import { useCallback, useEffect, useState } from "react";
import { Deal, Stage } from "./types";
import {
  getDeals,
  addDeal as addDealToStore,
  updateDeal as updateDealInStore,
  deleteDeal as deleteDealFromStore,
  moveDeal as moveDealInStore,
} from "./store";

export function useDeals() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setDeals(getDeals());
    setLoaded(true);
  }, []);

  const refresh = useCallback(() => {
    setDeals(getDeals());
  }, []);

  const addDeal = useCallback(
    (deal: Omit<Deal, "id" | "dateAdded">) => {
      addDealToStore(deal);
      refresh();
    },
    [refresh]
  );

  const editDeal = useCallback(
    (id: string, updates: Partial<Omit<Deal, "id">>) => {
      updateDealInStore(id, updates);
      refresh();
    },
    [refresh]
  );

  const removeDeal = useCallback(
    (id: string) => {
      deleteDealFromStore(id);
      refresh();
    },
    [refresh]
  );

  const moveDeal = useCallback(
    (id: string, stage: Stage) => {
      moveDealInStore(id, stage);
      refresh();
    },
    [refresh]
  );

  return { deals, loaded, addDeal, editDeal, removeDeal, moveDeal };
}
