import { InsightsDirectory } from "@/components/InsightsDirectory";
import { topics } from "@/lib/content";
import { getInsights } from "@/lib/insights";



export const metadata = { title: "Insights" };

export default async function InsightsPage() {
  const insights = await getInsights();
  const availableTopics = Array.from(new Set(insights.flatMap(insight => insight.topics)));
  return (
    <>
      <section className="page-hero insights-hero">
        <div className="container insight-cover">
          <div>
            <h1>Insights</h1>
            <p>Actionable perspectives on technology, strategy, and transformation — built to help leaders stay ahead.</p>
            <a className="button" href="#insights">Explore Insights</a>
          </div>
          <img className="insight-cover-image" src="/assets/images/insights-journal.webp" alt="" width={1200} height={800} fetchPriority="high" />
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
