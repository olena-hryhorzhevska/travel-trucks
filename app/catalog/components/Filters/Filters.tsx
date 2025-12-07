"use client";

import { useFiltersStore } from "@/store/filters.store";
import styles from "./Filters.module.css";
import { useState } from "react";
import { CamperFilters } from "@/types/filters";
import { api } from "@/lib/api/api";
import toast from "react-hot-toast";
import { Camper } from "@/types/camper";

export default function Filters() {
  const setFilters = useFiltersStore((s) => s.setFilters);
  const [localFilters, setLocalFilters] = useState<CamperFilters>({});

  function update<K extends keyof CamperFilters>(
    key: K,
    value: CamperFilters[K]
  ) {
    setLocalFilters((prev) => {
      if (value === false || value === "" || value === undefined) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      }

      return { ...prev, [key]: value };
    });
  }

  async function handleSearch() {
    const res = await api.get("/campers");
    const all = res.data.items as Camper[];

    const cities = all.map((c) => c.location.toLowerCase());
    const userCity = (localFilters.location || "").toLowerCase();
    if (userCity && !cities.some((city) => city.includes(userCity))) {
      toast.error("This city does not exist");
      return;
    }

    setFilters(localFilters);
  }

  return (
    <aside className={styles.filters}>
      <div className={styles.block}>
        <label className={styles.label}>Location</label>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            placeholder="City"
            value={localFilters.location || ""}
            onChange={(e) => update("location", e.target.value)}
            className={styles.input}
          />
          <svg
            width="20"
            height="20"
            className={`${styles.icon} ${styles.iconMain}`}
          >
            <use href="/icons/sprite.svg#book" />
          </svg>
          <svg
            width="20"
            height="20"
            className={`${styles.icon} ${styles.iconGray}`}
          >
            <use href="/icons/sprite.svg#bookgrey" />
          </svg>
        </div>
      </div>

      <div className={styles.filterBlock}>
        <h3 className={styles.sectionTitle}>Filters</h3>

        <div className={styles.vehicleBlock}>
          <h3 className={styles.title}>Vehicle equipment</h3>

          <div className={styles.equipmentGrid}>
            <button
              className={`${styles.equipBtn} ${localFilters.AC ? styles.active : ""}`}
              onClick={() => update("AC", !localFilters.AC)}
            >
              <svg width="32" height="32" className={styles.iconVehicle}>
                <use href="/icons/sprite.svg#wind" />
              </svg>
              AC
            </button>

            <button
              className={`${styles.equipBtn} ${
                localFilters.transmission === "automatic" ? styles.active : ""
              }`}
              onClick={() =>
                update(
                  "transmission",
                  localFilters.transmission === "automatic"
                    ? undefined
                    : "automatic"
                )
              }
            >
              <svg width="32" height="32" className={styles.iconVehicle}>
                <use href="/icons/sprite.svg#diagram" />
              </svg>
              Automatic
            </button>

            <button
              className={`${styles.equipBtn} ${
                localFilters.kitchen ? styles.active : ""
              }`}
              onClick={() => update("kitchen", !localFilters.kitchen)}
            >
              <svg width="32" height="32" className={styles.iconVehicle}>
                <use href="/icons/sprite.svg#kitchen" />
              </svg>
              Kitchen
            </button>

            <button
              className={`${styles.equipBtn} ${
                localFilters.TV ? styles.active : ""
              }`}
              onClick={() => update("TV", !localFilters.TV)}
            >
              <svg width="32" height="32" className={styles.iconVehicle}>
                <use href="/icons/sprite.svg#tv" />
              </svg>
              TV
            </button>

            <button
              className={`${styles.equipBtn} ${
                localFilters.bathroom ? styles.active : ""
              }`}
              onClick={() => update("bathroom", !localFilters.bathroom)}
            >
              <svg width="32" height="32" className={styles.iconVehicle}>
                <use href="/icons/sprite.svg#shower" />
              </svg>
              Bathroom
            </button>
          </div>
        </div>

        <div className={styles.vehicleBlock}>
          <h3 className={styles.title}>Vehicle type</h3>
          <div className={styles.typeGrid}>
            <button
              className={`${styles.typeBtn} ${
                localFilters.form === "panelTruck" ? styles.active : ""
              }`}
              onClick={() =>
                update(
                  "form",
                  localFilters.form === "panelTruck" ? undefined : "panelTruck"
                )
              }
            >
              <svg width="32" height="32" className={styles.iconVehicle}>
                <use href="/icons/sprite.svg#van" />
              </svg>
              Van
            </button>

            <button
              className={`${styles.typeBtn} ${
                localFilters.form === "fullyIntegrated" ? styles.active : ""
              }`}
              onClick={() =>
                update(
                  "form",
                  localFilters.form === "fullyIntegrated"
                    ? undefined
                    : "fullyIntegrated"
                )
              }
            >
              <svg width="32" height="32" className={styles.iconVehicle}>
                <use href="/icons/sprite.svg#integrated" />
              </svg>
              Fully <br /> Integrated
            </button>

            <button
              className={`${styles.typeBtn} ${
                localFilters.form === "alcove" ? styles.active : ""
              }`}
              onClick={() =>
                update(
                  "form",
                  localFilters.form === "alcove" ? undefined : "alcove"
                )
              }
            >
              <svg width="32" height="32" className={styles.iconVehicle}>
                <use href="/icons/sprite.svg#alcove" />
              </svg>
              Alcove
            </button>
          </div>
        </div>
      </div>
      <button className={styles.searchBtn} onClick={handleSearch}>
        Search
      </button>
    </aside>
  );
}
