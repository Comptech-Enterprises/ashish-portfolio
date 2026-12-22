import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Preloader from "@/components/Preloader";
import ScrollFx from "@/components/ScrollFx";
import PointerFx from "@/components/PointerFx";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleFaq from "@/components/ArticleFaq";
import InsightCard from "@/components/InsightCard";
import {
  INSIGHTS,
  INSIGHT_AUTHOR,
  INSIGHT_DISCLAIMER,
  INSIGHTS_SECTION_HREF,
  SITE_URL,
  formatInsightDate,
  getInsight,
  insightImageUrl,
  insightUrl,
  readingMinutes,
  type Insight,
} from "@/lib/insights";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return INSIGHTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const insight = getInsight((await params).slug);
  if (!insight) return {};
  const url = insightUrl(insight.slug);
  const image = { url: insightImageUrl(insight), width: 1200, height: 675, alt: insight.imageAlt };
  return {
    title: insight.metaTitle,
    description: insight.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      url,
      title: insight.metaTitle,
      description: insight.description,
      publishedTime: insight.datePublished,
      modifiedTime: insight.dateModified,
      authors: [INSIGHT_AUTHOR.name],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: insight.metaTitle, description: insight.description, images: [image.url] },
  };
}

const jsonScript = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

function structuredData(insight: Insight) {
  const url = insightUrl(insight.slug);
  const citations = insight.sources.flatMap((source) => (typeof source === "string" ? [] : [source.url]));
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: insight.title,
    description: insight.description,
    image: insightImageUrl(insight),
    datePublished: insight.datePublished,
    dateModified: insight.dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Person",
      name: INSIGHT_AUTHOR.name,
      jobTitle: INSIGHT_AUTHOR.jobTitle,
      worksFor: { "@type": "Organization", name: INSIGHT_AUTHOR.organization },
    },
    publisher: { "@type": "Organization", name: INSIGHT_AUTHOR.organization, url: SITE_URL },
    ...(citations.length > 0 && { citation: citations }),
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: insight.faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return [blogPosting, faqPage];
}

export default async function InsightPage({ params }: { params: Promise<Params> }) {
  const insight = getInsight((await params).slug);
  if (!insight) notFound();

  const related = insight.related.map(getInsight).filter((i): i is Insight => i !== undefined);

  return (
    <>
      {structuredData(insight).map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={jsonScript(data)} />
      ))}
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
        <article className="wrap article__wrap">
          <nav aria-label="Breadcrumb" className="article__crumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <a href={INSIGHTS_SECTION_HREF}>Advisory Insights</a>
          </nav>

          <header>
            <p className="eyebrow">{insight.category}</p>
            <h1 className="article__title">{insight.title}</h1>
            <p className="lead">{insight.intro}</p>
            {insight.note && <p className="article__caveat">{insight.note}</p>}
            <p className="article__meta">
              <span>By <strong>{INSIGHT_AUTHOR.name}</strong>, {INSIGHT_AUTHOR.byline}</span>
              <span>
                Last updated: <time dateTime={insight.dateModified}>{formatInsightDate(insight.dateModified)}</time>
              </span>
              <span>{readingMinutes(insight)} min read</span>
            </p>
          </header>

          <Image
            src={insight.image}
            alt={insight.imageAlt}
            width={1200}
            height={675}
            sizes="(max-width: 880px) 100vw, 840px"
            priority
            className="article__hero"
          />

          <div className="article__body">
            {insight.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.blocks.map((block, i) => {
                  if (block.kind === "p") return <p key={i}>{block.text}</p>;
                  if (block.kind === "table") {
                    return (
                      <div key={i} className="article__table">
                        <table>
                          <thead>
                            <tr>
                              {block.headers.map((header) => (
                                <th key={header} scope="col">{header}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map(([label, ...cells]) => (
                              <tr key={label}>
                                <th scope="row">{label}</th>
                                {cells.map((cell, j) => (
                                  <td key={j}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }
                  return (
                    <ul key={i} className={block.ordered ? "article__steps" : "article__bullets"}>
                      {block.items.map((item) => (
                        <li key={item.lead ?? item.text}>
                          {item.lead && <strong>{item.lead} </strong>}
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  );
                })}
              </section>
            ))}
          </div>

          <section className="article__faq faq" aria-labelledby="article-faq-title">
            <h2 id="article-faq-title" className="article__faq-title">Frequently asked questions</h2>
            <ArticleFaq items={insight.faqs} />
          </section>

          <aside className="article__note">
            <p>
              <em>{INSIGHT_DISCLAIMER}</em> To discuss your plans, contact {INSIGHT_AUTHOR.name} at {INSIGHT_AUTHOR.organization}:{" "}
              <a href="mailto:ashish@vibgyorrealestate.com">ashish@vibgyorrealestate.com</a> or WhatsApp{" "}
              <a href="https://wa.me/971504361285" target="_blank" rel="noopener noreferrer">+971 50 436 1285</a>.
            </p>
            <h2>Sources</h2>
            <ul>
              {insight.sources.map((source) =>
                typeof source === "string" ? (
                  <li key={source}>{source}</li>
                ) : (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
                    <small>Used for: {source.usedFor}</small>
                  </li>
                )
              )}
            </ul>
          </aside>
        </article>

        <section className="wrap article__wrap article__related" aria-labelledby="related-title">
          <h2 id="related-title" className="article__related-title">Related articles</h2>
          <div className="insights__grid insights__grid--related">
            {related.map((item) => (
              <InsightCard key={item.slug} insight={item} />
            ))}
          </div>
          <p className="article__back">
            <a href={INSIGHTS_SECTION_HREF} className="card__more">← Back to Advisory Insights</a>
          </p>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
