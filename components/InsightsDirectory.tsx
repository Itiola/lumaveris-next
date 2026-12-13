"use client";

import { useState } from "react";
import { InsightCard } from "./InsightCard";
import type { Insight } from "@/lib/content";

export function InsightsDirectory({ insights, topics }: { insights: Insight[]; topics: string[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = insights.filter(insight => {
    const summary = [insight.title, insight.excerpt, ...insight.topics].join(" ").toLowerCase();
    return (!selected || insight.topics.includes(selected)) && terms.every(term => summary.includes(term));
  });
  return (
    <>
      <div className="directory-heading"><h2>All articles</h2></div>
      <div className="directory-layout">
        <div className="directory-controls">
          <label className="insights-search">
            <span>Search articles</span>
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Title or topic" />
          </label>
          <div className="filters" role="group" aria-label="Filter insights by topic">
            <button className={!selected ? "active" : ""} type="button" onClick={() => setSelected(null)} aria-pressed={!selected}>All insights</button>
            {topics.map(topic => <button className={selected === topic ? "active" : ""} type="button" key={topic} onClick={() => setSelected(topic === selected ? null : topic)} aria-pressed={selected === topic}>{topic}</button>)}
          </div>
          <p className="filter-status" aria-live="polite">Showing {filtered.length} insight{filtered.length === 1 ? "" : "s"}</p>
        </div>
        <div>
          {filtered.length === 0 && (
            <div className="insight-empty">
              <p>No articles match your search.</p>
              <button type="button" onClick={() => { setQuery(""); setSelected(null); }}>Clear search and filters</button>
            </div>
          )}
          <div className="insights-grid insights-magazine">{filtered.map(insight => <InsightCard key={insight.slug} insight={insight} heading="h3" />)}</div>
        </div>
      </div>
    </>
  );
}
