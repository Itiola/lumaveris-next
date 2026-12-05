import type { Insight } from "@/lib/content";

const publicationDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC"
});

export function InsightByline({ insight }: { insight: Pick<Insight, "author" | "publishedAt"> }) {
  const date = insight.publishedAt ? new Date(insight.publishedAt) : null;
  const hasDate = date && Number.isFinite(date.getTime());
  if (!insight.author && !hasDate) return null;

  return (
    <p className="insight-byline">
      {insight.author && <span>By {insight.author}</span>}
      {hasDate && <time dateTime={insight.publishedAt}>{publicationDate.format(date)}</time>}
    </p>
  );
}
