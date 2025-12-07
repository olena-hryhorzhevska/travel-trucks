import { CamperFilters } from "@/types/filters";
import { api } from "../api/api";

export async function fetchCampers(filters: CamperFilters, page: number) {
  const res = await api.get("/campers", {
    params: {
      ...filters,
      page,
      limit: 4,
    },
  });

  return res.data;
}