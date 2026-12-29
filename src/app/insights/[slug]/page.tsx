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
import ArticleToc from "@/components/ArticleToc";
import InsightRow from "@/components/InsightRow";
import ShareButton from "@/components/ShareButton";
import {
  INSIGHTS,
  INSIGHT_AUTHOR,
  INSIGHT_COVER_SIZE,
  INSIGHT_DISCLAIMER,
  INSIGHT_FIGURE_SIZE,
  SITE_URL,
  formatInsightDate,
  getInsight,
  insightFigures,
  insightImageUrl,
  insightUrl,
  readingMinutes,
  type Insight,
} from "@/lib/insights";

type Params = { slug: string };

const sectionId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return INSIGHTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const insight = getInsight((await params).slug);
  if (!insight) return {};
  const url = insightUrl(insight.slug);
  const image = { url: insightImageUrl(insight), ...INSIGHT_COVER_SIZE, alt: insight.imageAlt };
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
  const minutes = readingMinutes(insight);
  const figures = insightFigures(insight);
  const initials = INSIGHT_AUTHOR.name.split(" ").map((word) => word[0]).join("");
  const tocItems = [
    ...insight.sections.map(({ heading }) => ({ id: sectionId(heading), label: heading })),
    { id: "faq", label: "Frequently asked questions" },
    { id: "cta", label: "Discuss your plans" },
  ];
  const contact = (
    <>
      To discuss your plans, contact {INSIGHT_AUTHOR.name} at {INSIGHT_AUTHOR.organization}:{" "}
      <a href="mailto:ashish@vibgyorrealestate.com">ashish@vibgyorrealestate.com</a> or WhatsApp{" "}
      <a href="https://wa.me/971504361285" target="_blank" rel="noopener noreferrer">+971 50 436 1285</a>.
    </>
  );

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
        <article className="article__shell">
          <nav aria-label="Breadcrumb" className="article__crumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/insights">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{insight.category}</span>
          </nav>

          <header className="article__head">
            <h1 className="article__title">{insight.title}</h1>
            <div className="article__byline">
              <span className="article__avatar" aria-hidden="true">{initials}</span>
              <span>By <strong>{INSIGHT_AUTHOR.name}</strong></span>
              <span className="article__dot" aria-hidden="true">·</span>
              <span>
                Updated <time dateTime={insight.dateModified}>{formatInsightDate(insight.dateModified)}</time>
              </span>
              <span className="article__dot" aria-hidden="true">·</span>
              <span>{minutes} min read</span>
              <ShareButton title={insight.title} url={insightUrl(insight.slug)} />
            </div>
          </header>

          <Image
            src={insight.image}
            alt={insight.imageAlt}
            width={INSIGHT_COVER_SIZE.width}
            height={INSIGHT_COVER_SIZE.height}
            sizes="(max-width: 1280px) 100vw, 1240px"
            priority
            className="article__cover"
          />

          <div className="article__layout">
            <ArticleToc items={tocItems} />

            <div className="article__main">
              <p className="article__lead">{insight.intro}</p>
              {insight.note && <p className="article__caveat">{insight.note}</p>}

              <div className="article__table article__glance">
                <table>
                  <thead>
                    <tr>
                      <th colSpan={2}>At a glance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Category</th>
                      <td>{insight.category}</td>
                    </tr>
                    <tr>
                      <th scope="row">Published</th>
                      <td>{formatInsightDate(insight.datePublished)}</td>
                    </tr>
                    <tr>
                      <th scope="row">Last updated</th>
                      <td>{formatInsightDate(insight.dateModified)}</td>
                    </tr>
                    <tr>
                      <th scope="row">Reading time</th>
                      <td>{minutes} min read</td>
                    </tr>
                    <tr>
                      <th scope="row">Author</th>
                      <td>{INSIGHT_AUTHOR.name}, {INSIGHT_AUTHOR.byline}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="article__body">
                {insight.sections.map((section, sectionIndex) => {
                  // The two photos sit under the second and third sections.
                  const figure = sectionIndex >= 1 ? figures[sectionIndex - 1] : undefined;
                  return (
                    <section key={section.heading} id={sectionId(section.heading)}>
                      <h2>{section.heading}</h2>
                      {figure && (
                        <figure className="article__figure">
                          <Image
                            src={figure.src}
                            alt={figure.alt}
                            width={INSIGHT_FIGURE_SIZE.width}
                            height={INSIGHT_FIGURE_SIZE.height}
                            sizes="(max-width: 1280px) 100vw, 719px"
                          />
                        </figure>
                      )}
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
                  );
                })}
              </div>

              <section id="faq" className="article__faq faq" aria-labelledby="article-faq-title">
                <h2 id="article-faq-title" className="article__faq-title">Frequently asked questions</h2>
                <ArticleFaq items={insight.faqs} />
              </section>

              <section id="cta" className="article__cta" aria-labelledby="article-cta-title">
                <h2 id="article-cta-title">Discuss your plans</h2>
                <p>{contact}</p>
              </section>

              <div className="article__author">
                <span className="article__avatar article__avatar--lg" aria-hidden="true">{initials}</span>
                <p>
                  <strong>{INSIGHT_AUTHOR.name}</strong>
                  <span>{INSIGHT_AUTHOR.byline}</span>
                </p>
              </div>

              <aside className="article__note">
                <p>
                  <em>{INSIGHT_DISCLAIMER}</em>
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
            </div>

            <aside className="article__cta-card" aria-label="Contact">
              <h2>Talk to {INSIGHT_AUTHOR.name}</h2>
              <p>{INSIGHT_AUTHOR.organization}</p>
              <div className="article__cta-actions">
                <a href="mailto:ashish@vibgyorrealestate.com" className="btn btn--sm">
                  <span>Email</span>
                </a>
                <a href="https://wa.me/971504361285" target="_blank" rel="noopener noreferrer" className="btn btn--sm btn--outline">
                  <span>WhatsApp</span>
                </a>
              </div>
            </aside>
          </div>
        </article>

        <section className="article__shell article__more" aria-labelledby="more-posts-title">
          <h2 id="more-posts-title" className="article__more-title">More posts</h2>
          <div className="article__more-grid">
            {related.map((item) => (
              <InsightRow key={item.slug} insight={item} variant="compact" />
            ))}
          </div>
          <p className="article__back">
            <Link href="/insights" className="card__more">← Back to Blog</Link>
          </p>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
