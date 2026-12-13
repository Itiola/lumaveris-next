import Link from "next/link";
import type { Insight } from "@/lib/content";
import { insightImageProps } from "@/lib/insight-image";
import { InsightByline } from "./InsightByline";

export function FeaturedInsight({ insight }: { insight: Insight }) {
  return (
    <article className="featured-insight">
      <img {...insightImageProps(insight.image, "(max-width: 760px) 92vw, 560px")} alt="" />
      <div className="featured-insight-copy">
        <p className="insight-kicker">{insight.topics[0] || "Insight"} · {insight.readingTime}</p>
        <h2><Link href={`/insights/${insight.slug}/`}>{insight.title}</Link></h2>
        <p>{insight.excerpt}</p>
        <InsightByline insight={insight} />
      </div>
    </article>
  );
}
