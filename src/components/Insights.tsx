import { INSIGHT_AUTHOR, INSIGHTS, SITE_URL, insightUrl } from "@/lib/insights";
import InsightCard from "./InsightCard";
import Reveal from "./Reveal";

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Advisory Insights",
  url: `${SITE_URL}/#insights`,
  author: { "@type": "Person", name: INSIGHT_AUTHOR.name },
  blogPost: INSIGHTS.map((i) => ({
    "@type": "BlogPosting",
    headline: i.title,
    url: insightUrl(i.slug),
    datePublished: i.datePublished,
  })),
};

export default function Insights() {
  return (
    <section className="insights section" id="insights" aria-labelledby="insights-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="wrap">
        <Reveal><p className="eyebrow">Guides &amp; Market Analysis</p></Reveal>
        <Reveal delay={100}><h2 className="h2" id="insights-title">Advisory <em>Insights</em></h2></Reveal>
        <Reveal delay={150}>
          <p className="lead">
            Practical, sourced guidance on buying property in Dubai: the process, the market, and how to verify who you are dealing with.
          </p>
        </Reveal>
        <div className="insights__grid">
          {INSIGHTS.map((insight, i) => (
            <Reveal key={insight.slug} delay={i * 80} className="insights__item">
              <InsightCard insight={insight} loaderTransition />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
