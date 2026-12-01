"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CatalogItem, Category } from "../catalog";
import styles from "./home.module.css";

const hue: Record<Category, string> = {
  "Full-Stack Apps": "#3b82f6",
  "Android Apps": "#22c55e",
  "iOS Apps": "#a5b4fc",
  "Custom Web Services": "#22d3ee",
  "E-commerce": "#f472b6",
  LMS: "#f59e0b",
  "Websites & UI": "#8b5cf6",
  "Tools & Automation": "#94a3b8",
};

export function Catalog({ items, categories }: { items: CatalogItem[]; categories: Category[] }) {
  const [active, setActive] = useState<Category | "All">("All");
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of categories) m.set(c, items.filter((p) => p.categories.includes(c)).length);
    return m;
  }, [items, categories]);
  const shown = active === "All" ? items : items.filter((p) => p.categories.includes(active));

  return (
    <>
      <div className={styles.filters} role="tablist" aria-label="Project categories">
        {(["All", ...categories] as const).map((c) => {
          const n = c === "All" ? items.length : counts.get(c) ?? 0;
          if (n === 0) return null;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              className={`${styles.filter} ${active === c ? styles.filterOn : ""}`}
              onClick={() => setActive(c)}
            >
              {c} <span>{n}</span>
            </button>
          );
        })}
      </div>

      <ul className={styles.grid}>
        {shown.map((p) => {
          const color = hue[p.categories[0]];
          return (
            <li
              key={p.title}
              className={styles.card}
              style={{ "--card": color } as React.CSSProperties}
            >
              <div className={styles.thumb}>
                <span className={styles.thumbMono}>
                  {p.title
                    .split(/\s+/)
                    .filter((w) => /^[A-Za-z0-9]/.test(w))
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span className={styles.thumbTag}>{p.tagline}</span>
                {p.live && <span className={styles.liveDot}>Live</span>}
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardCats}>
                  {p.categories.map((c) => (
                    <span key={c} style={{ color: hue[c] }}>
                      {c}
                    </span>
                  ))}
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className={styles.chips}>
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.note && <p className={styles.note}>{p.note}</p>}
                <div className={styles.cardLinks}>
                  {p.live && (
                    <a className={styles.linkPrimary} href={p.live} target="_blank" rel="noopener noreferrer">
                      Live demo ↗
                    </a>
                  )}
                  {p.download && (
                    <a className={styles.linkPrimary} href={p.download} target="_blank" rel="noopener noreferrer">
                      Download APK ↓
                    </a>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noopener noreferrer">
                      Code
                    </a>
                  )}
                  {p.caseStudy && <Link href={p.caseStudy}>Case study →</Link>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
