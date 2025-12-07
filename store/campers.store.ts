import { create } from "zustand";
import { Camper } from "@/types/camper";

interface CampersState {
  campers: Camper[];
  page: number;

  setCampers: (data: Camper[]) => void;
  addCampers: (data: Camper[]) => void;
  resetPage: () => void;
  nextPage: () => void;
}

export const useCampersStore = create<CampersState>((set) => ({
  campers: [],
  page: 1,

  setCampers: (data) => set({ campers: data }),
  addCampers: (data) =>
    set((state) => ({ campers: [...state.campers, ...data] })),

  resetPage: () => set({ page: 1 }),
  nextPage: () =>
    set((state) => ({
      page: state.page + 1,
    })),
}));
