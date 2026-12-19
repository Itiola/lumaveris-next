import { insights as localInsights, type Insight } from "@/lib/content";
import { sanityClient } from "@/lib/sanity";
import { cloudGovernanceInsight } from "@/lib/insight-articles/cloud-governance";

const insightFields = [
  '{',
  '"slug": slug.current, title, excerpt, featured, publishedAt, "author": author->name,',
  '"topics": coalesce(topics[]->title, []),',
  '"image": coverImage.asset->url,',
  '"readingTime": coalesce(readingTime, "5 min read"),',
  '"portableBody": body[]{..., _type == "articleImage" => {"url": asset->url}},',
  '"body": []',
  '}'
].join(" ");

const allInsightsQuery = '*[_type == "article" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc) ' + insightFields;

function usableInsight(value: Partial<Insight>): value is Insight {
  return Boolean(value.slug && value.title && value.excerpt && value.image && value.topics && value.portableBody);
}

// A repository-backed article is published with the Netlify build. If later
// migrated to Sanity, the valid CMS article with the same slug takes precedence.
function includeCloudGovernanceInsight(insights: Insight[]): Insight[] {
  if (insights.some(insight => insight.slug === cloudGovernanceInsight.slug)) return insights;
  return [cloudGovernanceInsight, ...insights].sort((first, second) =>
    (second.publishedAt ?? "").localeCompare(first.publishedAt ?? "")
  );
}

export async function getInsights(): Promise<Insight[]> {
  if (!sanityClient) return includeCloudGovernanceInsight(localInsights);
  try {
    const results = await sanityClient.fetch<Partial<Insight>[]>(allInsightsQuery);
    const published = results.filter(usableInsight);
    return includeCloudGovernanceInsight(published.length ? published : localInsights);
  } catch {
    return includeCloudGovernanceInsight(localInsights);
  }
}
