import { insightImageProps } from "@/lib/insight-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getInsights } from "@/lib/insights";
import { InsightByline } from "@/components/InsightByline";
import { InsightCard } from "@/components/InsightCard";
import { ArticleFigure } from "@/components/ArticleFigure";
import { ShareInsight } from "@/components/ShareInsight";
import type { Metadata } from "next";
import { PortableText, type PortableTextComponents } from "@portabletext/react";

export async function generateStaticParams() {
  return (await getInsights()).map(insight => ({ slug: insight.slug }));
}

const siteUrl = "https://lumaveris.com";
const articleUrl = (slug: string) => `${siteUrl}/insights/${slug}/`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = (await getInsights()).find(item => item.slug === slug);
  if (!insight) return {};
  const { title, excerpt: description } = insight;
  const url = articleUrl(slug);
  const image = new URL(insight.image, siteUrl);
  if (image.hostname === "cdn.sanity.io") image.searchParams.set("w", "1200");

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, images: [image.href], publishedTime: insight.publishedAt },
    twitter: { card: "summary_large_image", title, description, images: [image.href] }
  };
}

export default async function InsightArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insights = await getInsights();
  const insight = insights.find(item => item.slug === slug);
  if (!insight) notFound();
  const otherInsights = insights.filter(item => item.slug !== slug);
  const related = otherInsights.filter(item => item.topics.some(topic => insight.topics.includes(topic)));
  const suggestions = [...related, ...otherInsights.filter(item => !related.includes(item))].slice(0, 2);
  const sections = insight.portableBody
    ? insight.portableBody.flatMap(block => {
        if (!("children" in block) || !block._key || block.style !== "h2") return [];
        const title = block.children.map(child => "text" in child ? child.text : "").join("").trim();
        return title ? [{ id: `section-${block._key}`, title }] : [];
      })
    : insight.body.flatMap((section, index) => section.heading
        ? [{ id: `section-${index}`, title: section.heading }]
        : []);
  const portableComponents: PortableTextComponents = {
    types: {
      articleFigure: ({ value }) => <ArticleFigure figure={value} />,
      articleImage: ({ value }) => value.url ? (
        <figure className="article-figure article-figure-image">
          <img {...insightImageProps(value.url, "(max-width: 820px) 92vw, 700px")} alt={value.alt ?? ""} loading="lazy" />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      ) : null
    },
    block: {
      h2: ({ children, value }) => <h2 id={value._key ? `section-${value._key}` : undefined}>{children}</h2>
    }
  };
  return (
    <>
      <section className="article-hero">
        <div className="container article-cover">
          <div className="article-heading">
            <Link className="article-breadcrumb" href="/insights">Insights</Link>
            <p className="eyebrow">Lumaveris insight · {insight.readingTime}</p>
            <h1>{insight.title}</h1>
            <InsightByline insight={insight} />
            <p className="article-deck">{insight.excerpt}</p>
            <div className="topic-list">{insight.topics.map(topic => <span key={topic}>{topic}</span>)}</div>
            <ShareInsight title={insight.title} url={articleUrl(slug)} />
          </div>
          <img className="insight-cover-image" {...insightImageProps(insight.image, "(max-width: 1260px) 92vw, 1160px")} alt="" fetchPriority="high" />
        </div>
      </section>
      <article className="article-body">
        {sections.length >= 3 && (
          <nav className="article-contents" aria-label="In this article">
            <p>In this article</p>
            <ul>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ul>
          </nav>
        )}
        <div className="article-prose">
          {insight.portableBody ? <PortableText value={insight.portableBody} components={portableComponents} /> : insight.body.map((section, index) => (
            <section key={index}>
              {section.heading && <h2 id={`section-${index}`}>{section.heading}</h2>}
              <p className={index === 0 ? "lead" : ""}>{section.text}</p>
            </section>
          ))}
        </div>
        <div className="article-end">
          <span>Continue exploring</span>
          <Link className="text-link" href="/insights">Browse all insights</Link>
        </div>
      </article>
      {suggestions.length > 0 && <section className="related-insights"><div className="container"><p className="insight-kicker">More perspectives</p><h2>Related insights</h2><div className="insights-grid">{suggestions.map(item => <InsightCard key={item.slug} insight={item} heading="h3" />)}</div></div></section>}
    </>
  );
}
