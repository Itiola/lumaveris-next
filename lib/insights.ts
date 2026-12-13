import { insights as localInsights, type Insight } from "@/lib/content";
import { sanityClient } from "@/lib/sanity";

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

export async function getInsights(): Promise<Insight[]> {
  if (!sanityClient) return localInsights;
  try {
    const results = await sanityClient.fetch<Partial<Insight>[]>(allInsightsQuery);
    const published = results.filter(usableInsight);
    return published.length ? published : localInsights;
  } catch {
    return localInsights;
  }
}
