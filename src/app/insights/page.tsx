import type { Metadata } from "next";
import Link from "next/link";
import Preloader from "@/components/Preloader";
import ScrollFx from "@/components/ScrollFx";
import PointerFx from "@/components/PointerFx";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import BlogTabs from "@/components/BlogTabs";
import {
  INSIGHTS,
  INSIGHT_COVER_SIZE,
  SITE_URL,
  formatInsightDate,
  insightImageUrl,
  readingMinutes,
} from "@/lib/insights";

const TITLE = "Advisory Insights: Dubai Property Guides and Market Analysis";
const DESCRIPTION =
  "Practical, sourced guidance on buying property in Dubai: the process, the market, and how to verify who you are dealing with.";
const URL = `${SITE_URL}/insights`;

// Newest first; articles published on the same day keep the order of the INSIGHTS array (later entry = newer).
const sorted = INSIGHTS.map((insight, index) => ({ insight, index }))
  .sort((a, b) => b.insight.datePublished.localeCompare(a.insight.datePublished) || b.index - a.index)
  .map(({ insight }) => insight);
const latest = sorted[0];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: insightImageUrl(latest), ...INSIGHT_COVER_SIZE, alt: latest.imageAlt }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [insightImageUrl(latest)] },
};

export default function InsightsIndexPage() {
  return (
    <>
      <Preloader />
      <ScrollFx />
      <PointerFx />
      <div className="progress" id="progress" />
      <div className="cursor" id="cursor">
        <span id="cursorLabel" />
      </div>
      <div className="sky" id="sky" />
      <div className="grain" />
      <Navbar base="/" />
      <main id="top" className="article section">
        <div className="blog">
          <nav aria-label="Breadcrumb" className="article__crumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Blog</span>
          </nav>
          <h1 className="sr-only">Advisory Insights: Dubai property guides and market analysis</h1>

          <section className="blog__latest" aria-labelledby="blog-latest-title">
            <div>
              <h2 id="blog-latest-title" className="blog__latest-title">Latest</h2>
              <Link href={`/insights/${latest.slug}`} className="blog__latest-link">
                {latest.title}
              </Link>
              <div className="blog__latest-body">
                <div className="blog-row__meta">
                  <time dateTime={latest.datePublished}>{formatInsightDate(latest.datePublished)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{readingMinutes(latest)} min read</span>
                  <span className="blog-pill">{latest.category}</span>
                </div>
                <Link href={`/insights/${latest.slug}`} className="blog-btn" aria-label={`Read blog: ${latest.title}`}>
                  Read blog
                </Link>
              </div>
            </div>
            <Link href={`/insights/${latest.slug}`} className="blog-img blog__latest-img" tabIndex={-1}>
              <Image
                src={latest.image}
                alt={latest.imageAlt}
                width={INSIGHT_COVER_SIZE.width}
                height={INSIGHT_COVER_SIZE.height}
                sizes="(min-width: 900px) 50vw, 100vw"
                priority
              />
            </Link>
          </section>

          <BlogTabs insights={sorted} latestSlug={latest.slug} />
        </div>
      </main>
      <Footer base="/" />
    </>
  );
}
