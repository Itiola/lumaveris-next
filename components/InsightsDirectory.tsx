"use client";

import { useState } from "react";
import { InsightCard } from "./InsightCard";
import type { Insight } from "@/lib/content";

export function InsightsDirectory({ insights, topics }: { insights: Insight[]; topics: string[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = selected ? insights.filter(insight => insight.topics.includes(selected)) : insights;
  return (
    <>
      <div className="directory-heading"><h2>All articles</h2></div>
      <div className="directory-layout">
        <div className="directory-controls">
          <div className="filters" role="group" aria-label="Filter insights by topic">
            <button className={!selected ? "active" : ""} type="button" onClick={() => setSelected(null)} aria-pressed={!selected}>All insights</button>
            {topics.map(topic => <button className={selected === topic ? "active" : ""} type="button" key={topic} onClick={() => setSelected(topic === selected ? null : topic)} aria-pressed={selected === topic}>{topic}</button>)}
          </div>
          <p className="filter-status" aria-live="polite">Showing {filtered.length} insight{filtered.length === 1 ? "" : "s"}</p>
        </div>
        <div>
          {filtered.length === 0 && <p className="insight-empty">No insights available for this topic.</p>}
          <div className="insights-grid insights-magazine">{filtered.map(insight => <InsightCard key={insight.slug} insight={insight} />)}</div>
        </div>
      </div>
    </>
  );
}
