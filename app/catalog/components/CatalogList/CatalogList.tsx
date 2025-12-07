"use client";

import { useState, useEffect } from "react";
import { Camper } from "@/types/camper";
import { useFiltersStore } from "@/store/filters.store";
import { fetchCampers } from "@/lib/api/campers";
import CamperCard from "../CamperCard/CamperCard";
import styles from "./CatalogList.module.css";
import toast from "react-hot-toast";

export default function CatalogList() {
  const [campersError, setCampersError] = useState<boolean>(false);
  const filters = useFiltersStore((s) => s.filters);
  const [total, setTotal] = useState(0);

  const [campers, setCampers] = useState<Camper[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function load() {
      try {
        setPage(1);
        const data = await fetchCampers(filters, 1);
        setCampers(data.items);
        setTotal(data.total);
      } catch (error) {
        if (error instanceof Error) {
          setCampersError(true);
          toast.error("There are no campers. Please try again.");
        }
      }
    }

    load();
  }, [filters]);

  async function loadMore() {
    const next = page + 1;
    const data = await fetchCampers(filters, next);

    setCampers((prev) => [...prev, ...data.items]);
    setPage(next);
    setTotal(data.total);
  }

  return (
    <div className={styles.list}>
      {campersError ? (
        <div className={styles.noResults}>No campers found</div>
      ) : (
        <>
          <div className={styles.cards}>
            {campers.map((camper) => (
              <CamperCard key={camper.id} camper={camper} />
            ))}
          </div>

          {campers.length < total && (
            <button className={styles.loadMore} onClick={loadMore}>
              Load more
            </button>
          )}
        </>
      )}
    </div>
  );
}
