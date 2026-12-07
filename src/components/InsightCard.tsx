import Image from "next/image";
import Link from "next/link";
import InsightLink from "./InsightLink";
import { formatInsightDate, readingMinutes, type Insight } from "@/lib/insights";

export default function InsightCard({ insight, priority = false, loaderTransition = false }: { insight: Insight; priority?: boolean; loaderTransition?: boolean }) {
  const TitleLink = loaderTransition ? InsightLink : Link;
  return (
    <article className="insight-card">
      <div className="insight-card__media">
        <Image
          src={insight.image}
          alt={insight.imageAlt}
          width={1200}
          height={675}
          sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 400px"
          priority={priority}
        />
      </div>
      <div className="insight-card__body">
        <p className="insight-card__meta">
          <span className="insight-card__cat">{insight.category}</span>
          <time dateTime={insight.datePublished}>{formatInsightDate(insight.datePublished)}</time>
          <span>{readingMinutes(insight)} min read</span>
        </p>
        <h3>
          <TitleLink href={`/insights/${insight.slug}`} className="insight-card__link">
            {insight.title}
          </TitleLink>
        </h3>
        <p className="insight-card__desc">{insight.description}</p>
        <span className="card__more" aria-hidden="true">Read article →</span>
      </div>
    </article>
  );
}
