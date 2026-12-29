"use client";

import { useState } from "react";
import InsightRow from "./InsightRow";
import type { Insight } from "@/lib/insights";

const ALL = "All";

/**
 * Category tabs and the post list. "All" lists every post except the one already featured under "Latest";
 * a category tab lists every post in that category.
 */
export default function BlogTabs({ insights, latestSlug }: { insights: Insight[]; latestSlug: string }) {
  const [active, setActive] = useState(ALL);
  const categories = [ALL, ...new Set(insights.map((i) => i.category))];
  const visible = insights.filter((i) => (active === ALL ? i.slug !== latestSlug : i.category === active));

  return (
    <section className="blog__all" aria-labelledby="blog-all-title">
      <h2 id="blog-all-title" className="sr-only">All articles</h2>
      <div className="blog__tabs" role="group" aria-label="Filter articles by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="blog__tab"
            aria-pressed={category === active}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="blog__list">
        {visible.map((insight) => (
          <InsightRow key={insight.slug} insight={insight} />
        ))}
      </div>
    </section>
  );
}
