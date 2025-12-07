import { create } from "zustand";
import { CamperFilters } from "@/types/filters";

interface FiltersState {
  filters: CamperFilters;
  setFilters: (newFilters: CamperFilters) => void;
  resetFilters: () => void;
}

export const useFiltersStore = create<FiltersState>((set) => ({
  filters: {},

  setFilters: (newFilters) =>
    set(() => ({
      filters: newFilters, 
    })),

  resetFilters: () => set({ filters: {} }),
}));
