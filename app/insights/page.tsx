import { InsightsDirectory } from "@/components/InsightsDirectory";
import { FeaturedInsight } from "@/components/FeaturedInsight";
import { topics } from "@/lib/content";
import { getInsights } from "@/lib/insights";



export const metadata = { title: "Insights" };

export default async function InsightsPage() {
  const insights = await getInsights();
  const availableTopics = Array.from(new Set(insights.flatMap(insight => insight.topics)));
  return (
    <>
      <section className="insights-intro">
        <div className="container">
          <div className="insights-intro-heading">
            <h1>Insights</h1>
            <p>Actionable perspectives on technology, strategy, and transformation — built to help leaders stay ahead.</p>
          </div>
          {insights[0] && <FeaturedInsight insight={insights[0]} />}
        </div>
      </section>
      <section id="insights" className="section">
        <div className="container">
          <InsightsDirectory insights={insights} topics={availableTopics.length ? availableTopics : topics} />
        </div>
      </section>
    </>
  );
}
