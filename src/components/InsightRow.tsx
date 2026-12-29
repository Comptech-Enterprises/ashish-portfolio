import Image from "next/image";
import Link from "next/link";
import { INSIGHT_COVER_SIZE, formatInsightDate, readingMinutes, type Insight } from "@/lib/insights";

/** One post in the blog list ("list") or in the "More posts" grid ("compact"): text on the left, thumbnail on the right. */
export default function InsightRow({ insight, variant = "list" }: { insight: Insight; variant?: "list" | "compact" }) {
  const href = `/insights/${insight.slug}`;
  const isList = variant === "list";
  return (
    <article className={`blog-row blog-row--${variant}`}>
      <div className="blog-row__text">
        <h3>
          <Link href={href}>{insight.title}</Link>
        </h3>
        <div className="blog-row__meta">
          <time dateTime={insight.datePublished}>{formatInsightDate(insight.datePublished)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingMinutes(insight)} min read</span>
          {isList && <span className="blog-pill">{insight.category}</span>}
        </div>
        {isList && (
          <Link href={href} className="blog-btn" aria-label={`Read blog: ${insight.title}`}>
            Read blog
          </Link>
        )}
      </div>
      <Link href={href} className="blog-img blog-row__img" tabIndex={-1}>
        <Image
          src={insight.image}
          alt={insight.imageAlt}
          width={INSIGHT_COVER_SIZE.width}
          height={INSIGHT_COVER_SIZE.height}
          sizes={isList ? "(max-width: 640px) 100vw, 340px" : "(max-width: 640px) 100vw, 200px"}
        />
      </Link>
    </article>
  );
}
