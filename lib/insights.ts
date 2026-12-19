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

// Owner-approved public topic labels for these published articles.
// Other articles continue to use their Sanity or bundled topic labels.
const approvedInsightTopics = new Map<string, string[]>([
  ["your-cloud-bill-is-a-governance-problem", ["Cloud & Infrastructure", "Governance", "Cost Optimisation", "Strategy"]],
  ["ai-transformation-starts-with-redesigning-how-work-gets-done", ["AI", "Transformation", "Strategy"]],
  ["review-software-usage-before-you-renew-the-contract", ["Governance", "Cost Optimisation", "Strategy"]],
  ["it-governance-ceo-guide", ["Governance", "Strategy"]],
  ["data-in-strategic-consulting", ["Data & Analytics", "Strategy"]],
  ["future-proof-your-business", ["Strategy"]],
]);

function prepareInsights(insights: Insight[]): Insight[] {
  return includeCloudGovernanceInsight(insights).map(insight => {
    const topics = approvedInsightTopics.get(insight.slug);
    return topics ? { ...insight, topics } : insight;
  });
}

export async function getInsights(): Promise<Insight[]> {
  if (!sanityClient) return prepareInsights(localInsights);
  try {
    const results = await sanityClient.fetch<Partial<Insight>[]>(allInsightsQuery);
    const published = results.filter(usableInsight);
    return prepareInsights(published.length ? published : localInsights);
  } catch {
    return prepareInsights(localInsights);
  }
}
