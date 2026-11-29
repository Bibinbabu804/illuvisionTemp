"use client";

import { useMemo } from "react";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/ui/Reveal";
import { screenTypes as fallbackScreenTypes } from "@/data/network";
import { howItWorks } from "@/data/planner";
import { extractDynamicAreas } from "@/lib/networkScreens";
import styles from "./NetworkStats.module.css";

/**
 * Network summary figures computed dynamically from live Advertising Screen
 * assets (GET /api/v1/public/marketplace/screens/map) and active screen formats
 * (GET /api/v1/public/marketplace/campaign/screen-types, covering both Fixed + Mobile).
 */
export default function NetworkStats({ screens = [], screenTypes = [], isLoading = false }) {
  const stats = useMemo(() => {
    const cityCount = extractDynamicAreas(screens).length;
    const rawMapTypes = new Set(
      screens
        .map((s) => String(s.rawType || s.type || "").trim().toLowerCase())
        .filter(Boolean)
    ).size;
    const formatCount =
      (Array.isArray(screenTypes) && screenTypes.length > 0 ? screenTypes.length : 0) ||
      rawMapTypes ||
      fallbackScreenTypes.length;

    return [
      { value: screens.length, label: "Screens on the network" },
      { value: cityCount, label: "Cities covered" },
      { value: formatCount, label: "Screen formats" },
      { value: howItWorks.length, label: "Steps from brief to live" },
    ];
  }, [screens, screenTypes]);

  if (isLoading && screens.length === 0) {
    return null;
  }

  return (
    <div className={styles.wrap}>
      <ul className={styles.row}>
        {stats.map((s, i) => (
          <Reveal as="li" key={s.label} delay={i * 90} className={styles.item}>
            <span className={styles.value}>
              <CountUp value={s.value} />
              {s.value > 0 && <i>+</i>}
            </span>
            <span className={styles.label}>{s.label}</span>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
