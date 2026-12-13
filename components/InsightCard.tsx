import { insightImageProps } from "@/lib/insight-image";
import Link from "next/link";
import { InsightByline } from "./InsightByline";
import type { Insight } from "@/lib/content";

export function InsightCard({ insight, heading: Heading = "h2" }: { insight: Insight; heading?: "h2" | "h3" }) {
  return (
    <article className="insight-card">
      <Link className="insight-image" href={"/insights/" + insight.slug} tabIndex={-1} aria-hidden="true"><img {...insightImageProps(insight.image, "(max-width: 670px) 92vw, (max-width: 1000px) 46vw, 480px")} alt="" loading="lazy" /></Link>
      <div className="insight-card-content">
        <div className="insight-meta"><span>{insight.topics[0] || 'Insight'}</span><span>{insight.readingTime}</span></div>
        <Heading><Link href={"/insights/" + insight.slug}>{insight.title}</Link></Heading>
        <p>{insight.excerpt}</p>
        <InsightByline insight={insight} />
        <Link className="text-link insight-read" href={"/insights/" + insight.slug}>Read insight <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
