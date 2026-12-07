import type { FaqItem } from "./content";

export type InsightBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; ordered?: boolean; items: { lead?: string; text: string }[] };

export type InsightSection = { heading: string; blocks: InsightBlock[] };

export type Insight = {
  slug: string;
  title: string;
  description: string;
  category: string;
  datePublished: string;
  dateModified: string;
  image: string;
  imageAlt: string;
  sections: InsightSection[];
  faqs: FaqItem[];
  sources: string[];
};

export const SITE_URL = "https://ashishlalwani.com";

/**
 * Homepage section link used on article pages. Rendered as a plain anchor (full page load) on purpose:
 * a client-side <Link> to "/#insights" appends the hash twice ("#insights#insights") in Next 16.2 when the
 * homepage was first opened with a hash, which breaks copied/refreshed URLs.
 */
export const INSIGHTS_SECTION_HREF = "/#insights";

export const INSIGHT_AUTHOR = {
  name: "Ashish Lalwani",
  jobTitle: "Real Estate Advisor",
  byline: "Real Estate Advisor, VIBGYOR Real Estate (ORN 1881)",
  organization: "VIBGYOR Real Estate",
};

export const INSIGHT_DISCLAIMER =
  "This article is general information, not financial, legal or tax advice. Verify figures and rules with the Dubai Land Department before you decide.";

const p = (text: string): InsightBlock => ({ kind: "p", text });
const ul = (...items: string[]): InsightBlock => ({ kind: "list", items: items.map((text) => ({ text })) });
const ol = (...items: [string, string][]): InsightBlock => ({
  kind: "list",
  ordered: true,
  items: items.map(([lead, text]) => ({ lead, text })),
});

/** Placeholder artwork lives in /public/images/insights. Replace a file or update `image` to swap it. */
export const INSIGHTS: Insight[] = [
  {
    slug: "buying-property-in-dubai",
    title: "How to Buy Property in Dubai: A 2026 Guide for Foreign Buyers",
    description:
      "How to buy property in Dubai as a foreigner: freehold areas, 7 steps, the 4% DLD fee, off-plan vs ready, Golden Visa rules and checks before you pay.",
    category: "Buyer Guide",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    image: "/images/insights/insight-buying-property-in-dubai.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a gold key, representing buying property in Dubai",
    sections: [
      {
        heading: "Can foreigners buy property in Dubai?",
        blocks: [
          p("Yes. Foreign ownership in Dubai is permitted in areas designated as freehold, and Law No. 7 of 2006 set the framework that lets foreigners buy, sell and own property there. In a freehold area the Dubai Land Department (DLD) registers the buyer as owner and issues a title deed, which is the legal proof of ownership. More than 70 areas are designated freehold, including Downtown Dubai, Palm Jumeirah, Business Bay, Dubai Motor City, Dubai Sports City and International City. Non-residents can buy as well as UAE residents. Some areas, such as Umm Suqeim and Jumeirah, are non-freehold areas open to Emiratis and GCC nationals, so always confirm the status of a specific unit through the DLD's Property Status Enquiry service or the Dubai REST app before you commit. Owners of freehold property can sell it, lease it or pass it to their heirs. Buyers of any nationality can be registered, so the practical questions are which area, which project and which agent, not whether you are allowed to buy."),
        ],
      },
      {
        heading: "The buying process in seven steps",
        blocks: [
          ol(
            ["Define your goal and total budget.", "Decide whether you are buying to live in, to rent out or to resell, and set a budget that includes fees, not only the price."],
            ["Choose a freehold area and property type.", "Match the community to your goal, then shortlist apartments, townhouses or villas."],
            ["Verify your agent.", "Confirm the agent is RERA-registered through the Dubai REST app or the DLD portal, and sign a written brokerage agreement."],
            ["Reserve the unit.", "For off-plan, you pay a reservation deposit and then sign the sale and purchase agreement (SPA), which must state the project's DLD registration and escrow account. For ready property, you sign a memorandum of understanding with the seller."],
            ["Pay through the right channel.", "Off-plan payments go to the project escrow account. Ready-property transfers are completed at a DLD-approved trustee centre."],
            ["Register the sale.", "Off-plan units are recorded provisionally in the DLD's Oqood system. Ready-property sales are registered at the trustee centre. The DLD fee applies to both."],
            ["Receive the title deed.", "For ready property, the title deed is issued after the transfer. For off-plan, it is issued after completion and handover."],
          ),
        ],
      },
      {
        heading: "Off-plan or ready: which suits you?",
        blocks: [
          p("Off-plan means buying a unit before the building is finished, usually with staged payments and a title deed only after handover. It carries delivery risk, which is why developer vetting matters. Ready property lets you inspect the unit, complete the transfer and usually rent or occupy it once the transfer is done. Off-plan accounted for 70.7% of Dubai residential transactions and 63.2% of sales value in Q3 2026, according to Consultancy-ME, but its share of transaction volume fell from 75.9% in the previous quarter. In the villa segment, completed-property sales of AED 13.18 billion exceeded off-plan villa sales of AED 12.88 billion. Both routes can work."),
          p("The right choice depends on your timeline, cash flow and appetite for delivery risk. Before choosing off-plan, confirm the developer, the project registration and the escrow account first. Before choosing ready property, check the title deed, the service-charge history and any developer no-objection certificate (NOC) or mortgage the seller must clear."),
        ],
      },
      {
        heading: "What buying really costs",
        blocks: [
          p("The largest upfront cost is the DLD transfer fee of 4% of the purchase price. The DLD shows it split 2% each for buyer and seller, but in practice the buyer usually pays all of it. On a AED 1,500,000 apartment, 4% is AED 60,000. Administrative fees typically add AED 4,000 to AED 5,000, and the title deed issuance fee is AED 250. For off-plan, the 4% is collected at Oqood registration, so no second transfer fee applies at handover. Also budget for agency commission, DEWA deposits, annual service charges and, if you are financing, mortgage registration and bank costs. Ask your advisor for a written all-in figure before you reserve a unit, because developers sometimes waive or subsidise some fees at launch. Fees are set by the Dubai Land Department and trustee centres, so ask for the current schedule at the time of purchase."),
        ],
      },
      {
        heading: "Financing and buying from abroad",
        blocks: [
          p("Buyers can pay in cash or finance the purchase with a mortgage. If you take a mortgage, you must also pay a mortgage registration fee to the Dubai Land Department, and the bank will have its own valuation, processing and insurance costs. Lending terms differ by bank and by whether you are a UAE resident, so ask each bank for a written offer before you reserve a unit. Non-residents can buy freehold property, and many do so from overseas using a power of attorney or by travelling for the transfer. Before you send money abroad, check the remittance and tax rules in your home country with a qualified adviser, because they apply regardless of where the property is. Keep a written record of every transfer, including the bank receipt and the reference the seller or developer gave you."),
        ],
      },
      {
        heading: "Property and residency: the Golden Visa",
        blocks: [
          p("Property worth at least AED 2 million qualifies for the 10-year Golden Visa. That can be one property or several combined, and under 2026 rules it includes off-plan and mortgaged property. In February 2026, the UAE removed the earlier AED 1 million upfront payment requirement, so eligibility now rests on the registered property value. Separately, the two-year investor visa dropped its AED 750,000 minimum for sole owners in 2026, while joint owners need a share worth at least AED 400,000 each. Visa rules have changed several times, so confirm the current requirements with the DLD before you choose a property for residency reasons. Treat residency as a benefit of a sound purchase, not the reason for one, because a property chosen only to reach a threshold can be a poor investment."),
        ],
      },
      {
        heading: "Common mistakes to avoid",
        blocks: [
          ul(
            "Budgeting for the price only and forgetting the 4% DLD fee, service charges and commission.",
            "Paying a developer or agent directly instead of the project escrow account.",
            "Assuming an area is freehold without checking the specific unit's status.",
            "Skipping the written brokerage agreement and commission disclosure.",
            "Choosing an off-plan project on the brochure alone, without checking registration and delivery record.",
          ),
        ],
      },
    ],
    faqs: [
      {
        question: "Can foreigners buy property in Dubai?",
        answer: "Yes. Foreigners, including non-residents, can buy freehold property in Dubai's designated areas. The Dubai Land Department registers the buyer as owner and issues a title deed. Check each unit's freehold status through the DLD or the Dubai REST app first.",
      },
      {
        question: "How much are the fees when buying property in Dubai?",
        answer: "The main cost is the 4% Dubai Land Department fee, which buyers usually pay in full. Add roughly AED 4,000 to 5,000 in administrative fees, plus agency commission and service charges. On AED 1.5 million, the DLD fee is AED 60,000.",
      },
      {
        question: "Does buying property in Dubai give me a visa?",
        answer: "Property worth at least AED 2 million, single or combined, qualifies for the 10-year Golden Visa, including off-plan and mortgaged property under 2026 rules. Sole owners can apply for a two-year investor visa with no minimum value. Confirm current rules with the DLD.",
      },
      {
        question: "Should I buy off-plan or ready property in Dubai?",
        answer: "Off-plan offers staged payments but carries delivery risk, with the title deed issued only after handover. Ready property lets you inspect the unit and receive the title deed after transfer. Your goal, budget and timeline decide, and off-plan needs developer vetting first.",
      },
    ],
    sources: [
      "u.ae, Buying property in Dubai (freehold areas)",
      "Khaleej Times, How foreigners can buy property in Dubai (DLD freehold area list)",
      "Dubizzle, All About Freehold Property Ownership in Dubai (Law No. 7 of 2006)",
      "The National, UAE property law: rules and processes foreign buyers need to know (70+ freehold areas)",
      "Bayut, Total cost of buying property in Dubai; Bhomes, Hidden costs when buying property in Dubai (2026)",
      "EGSH, Cost of buying property in Dubai; UAE Expert Hub, DLD fees Dubai (admin and title deed fees)",
      "Consultancy-ME, 20 November 2026 (Q3 2026 off-plan share)",
      "Gulf News, Dubai scraps minimum property value for solo investor visas; Property Finder, Golden Visa through Dubai property",
    ],
  },
  {
    slug: "dubai-real-estate-market-2026",
    title: "Dubai Real Estate Market 2026: Trends and the 2027 Outlook",
    description:
      "Dubai property market 2026: transactions near Dh625bn, a stabilising Q3, off-plan share at 70.7% and why 2027 supply makes project selection matter.",
    category: "Market Outlook",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    image: "/images/insights/insight-dubai-real-estate-market-2026.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a rising bar chart, representing the 2026 property market",
    sections: [
      {
        heading: "Where activity stands",
        blocks: [
          p("Real estate transactions in Dubai approached Dh625 billion across more than 181,000 deals in the first ten months of 2026, according to Khaleej Times, a level among the highest in the emirate's history. October sales value rose 18% month on month to about Dh34.8 billion and volume rose 5%, the first monthly increase after two months of decline. Savills recorded AED 70.8 billion in residential transactions for Q3 2026. Mohamed Al Mutawa, Chairman of Al Waleed Real Estate, describes the 2026 movement as a natural and healthy correction, not a slowdown, and says investors are becoming more selective. The headline picture is a market that remains very active but is no longer rising in a straight line. Because transaction counts and values depend on what a source includes, compare like with like before drawing conclusions, and see the section on reading market data below."),
        ],
      },
      {
        heading: "Q3 2026: a market stabilising",
        blocks: [
          p("Savills says Dubai's residential market entered a period of stabilisation in Q3 2026, with transaction activity, pricing and new supply moderating after several years of strong growth. Ready-property transactions strengthened, rental activity rebounded 16% quarter on quarter, and the prime segment stayed resilient despite lower volumes. Consultancy-ME reports that off-plan still accounted for 70.7% of transactions and 63.2% of sales value, but its share of transaction volume fell from 75.9% in the preceding quarter. Sales prices stayed relatively steady even as transaction values declined, and completed villa sales of AED 13.18 billion exceeded off-plan villa sales of AED 12.88 billion. The shift suggests more buyers are choosing finished homes they can inspect. Savills' wording matters: stabilisation describes slower, steadier activity after years of rapid growth, not a collapse in demand. For investors, that usually means less price momentum to rely on and more attention to yield, location and project quality."),
        ],
      },
      {
        heading: "Supply: the variable to watch in 2027",
        blocks: [
          p("New supply is the main swing factor. Dubai's residential inventory stood at roughly 935,000 units at the end of 2025, with about 46,700 homes delivered that year. Forecasts reported in February 2026 pointed to around 55,000 handovers in 2026 and roughly 75,000 in 2027, while Reliant Surveyors cites around 58,581 homes scheduled for 2026. Forecasts differ by source and projects often complete late, so treat them as ranges. Driven Properties expects some softening in rents in areas with high new supply, while sales prices remain largely stable. Al Mutawa expects higher supply in 2027 and 2028 to create greater differentiation between projects, with less competitive ones facing pricing and rental pressure. Dubai would need roughly 40,000 new units a year to keep supply and demand broadly balanced, according to an analyst quoted by Gulf News, which is well below the forecast handovers for 2027."),
        ],
      },
      {
        heading: "How to read Dubai market data",
        blocks: [
          p("Dubai market figures often differ because sources count different things. Khaleej Times cites transactions approaching Dh625 billion across more than 181,000 deals in ten months. An analysis of Dubai Land Department records by APIL Properties counts 142,740 sales records worth AED 436.44 billion between 1 January and 21 November 2026. The second figure covers sales records only, while the first appears to cover a broader set of transactions, though the sources do not say so explicitly. Savills and Consultancy-ME report quarterly residential data, which is different again. When you compare numbers, check the period, whether the figure covers sales only or all transactions, and whether it counts off-plan, ready or both. State the source and date whenever you quote a figure, and treat any figure without them with caution."),
        ],
      },
      {
        heading: "Where opportunity may concentrate in 2027",
        blocks: [
          p("Experts quoted by Khaleej Times expect opportunities to become more concentrated. Office and retail rents have risen because supply is relatively limited, which supports commercial demand. Dubai South is expected to attract sustained interest, supported by the expanded Al Maktoum International Airport, and areas near future Dubai Metro extensions could see stronger investment interest. In residential, a 2026 commentary on market cycles flagged the need to be especially selective in high-volume pipelines such as Jumeirah Village Circle, and to watch days on market and off-plan absorption. None of this predicts a price direction. It shows where project quality and location are likely to matter most. Commercial and emerging-area opportunities carry their own risks, including longer lease cycles and slower infrastructure timelines, so apply the same verification standard you would to any residential project."),
        ],
      },
      {
        heading: "What this means for buyers",
        blocks: [
          ul(
            "Compare projects on net yield after service charges, vacancy and purchase fees, not on gross yield alone.",
            "Stress-test your rent assumption in areas with large handover pipelines.",
            "Vet the developer, the project registration and the escrow account before any off-plan purchase.",
            "Plan your exit when you buy, and check how many comparable units are launching nearby.",
            "Use dated, sourced data, and refresh it before you decide.",
          ),
        ],
      },
    ],
    faqs: [
      {
        question: "Is the Dubai property market slowing in 2026?",
        answer: "Activity is moderating, not collapsing. Transactions approached Dh625 billion in ten months, and Savills calls Q3 2026 a period of stabilisation, with ready-home sales strengthening. Experts describe a healthy correction as new supply arrives and investors grow more selective.",
      },
      {
        question: "What share of Dubai property sales is off-plan?",
        answer: "Off-plan made up 70.7% of Dubai residential transactions and 63.2% of sales value in Q3 2026, according to Consultancy-ME. Its share of transaction volume fell from 75.9% in the previous quarter as ready-home sales grew.",
      },
      {
        question: "Will new supply affect Dubai prices and rents in 2027?",
        answer: "Forecasts point to roughly 75,000 homes handed over in 2027, up from about 55,000 in 2026. Analysts expect softer rents where supply is high and bigger gaps between projects, while sales prices are expected to stay largely stable.",
      },
      {
        question: "Which Dubai areas could attract investors in 2027?",
        answer: "Experts name Dubai South, supported by the expanded Al Maktoum International Airport, and areas near planned Metro extensions, alongside offices and retail, where limited supply has lifted rents. Check project quality and the developer before buying anywhere.",
      },
    ],
    sources: [
      "Khaleej Times, 18 November 2026: Dubai property market enters new phase of maturity in 2026",
      "Savills, Dubai Residential Market Report Q3 2026; Savills News, Dubai residential market enters period of stabilisation",
      "Consultancy-ME, 20 November 2026: Dubai property market sees rise in ready-home sales as prices stabilise",
      "Khaleej Times, 11 February 2026: Will Dubai housing market see an oversupply in 2026?",
      "Khaleej Times, Dubai real estate 2026: scarcity, smart selection and shifting demand (Driven Properties commentary)",
    ],
  },
  {
    slug: "trust-in-dubai-real-estate",
    title: "Why Trust Is the Only Currency in Dubai Real Estate, and How to Verify It",
    description:
      "How to verify a Dubai real estate agent: RERA registration, BRN, ORN, Trakheesi permits, written agreements and escrow payments, with red flags to avoid.",
    category: "Trust & Verification",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    image: "/images/insights/insight-trust-in-dubai-real-estate.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a gold shield and check mark, representing verified, trusted advice",
    sections: [
      {
        heading: "Why trust matters more in property",
        blocks: [
          p("A property purchase is usually the largest transaction a person makes, and in Dubai it is often made from another country, sometimes years before the building is complete. That combination makes mistakes expensive and hard to reverse. Trust therefore has to rest on checks, not on a pleasant first conversation or a polished brochure. The good news is that Dubai gives buyers official tools to verify almost everything. The Dubai Land Department (DLD) and its regulator, the Real Estate Regulatory Agency (RERA), run the Dubai REST app and a licence-verification service, so a buyer can confirm who is licensed to sell, what is being advertised and where money should go, usually in a few minutes."),
        ],
      },
      {
        heading: "Five checks on any agent or brokerage",
        blocks: [
          ol(
            ["Agent registration.", "Ask for the agent's RERA ID card and broker registration number (BRN), then verify it through the Dubai REST app or the DLD portal."],
            ["Brokerage licence.", "Ask for the company's ORN and verify the licence through the DLD's Verify License and Permits service, which runs on the Trakheesi system."],
            ["Advertisement permit.", "A valid Trakheesi advertising permit is required before a listing is marketed. Check that the permit number is displayed and valid."],
            ["Written agreement.", "Sign a written brokerage agreement and get the commission disclosed in writing before you proceed."],
            ["Payment route.", "For off-plan, payments belong in the project escrow account. Keep every payment instruction and receipt."],
          ),
          p("Each of these takes minutes, and a licensed advisor should be happy to wait while you complete them."),
        ],
      },
      {
        heading: "Checks on the property and the deal",
        blocks: [
          p("Verifying the agent is only half the job. Confirm the property or project as well. For a ready unit, check the title deed and the property's status through the DLD's Property Status Enquiry service or the Dubai REST app. For off-plan, ask for the project registration certificate or Oqood reference and verify it with the DLD. Each sale and purchase agreement (SPA) must comply with RERA's standard terms and mention both the project's DLD registration and its escrow account details. Match the unit number, floor plan, price and payment schedule in the SPA against what was advertised, and do not sign if any of them differ without a written explanation."),
        ],
      },
      {
        heading: "Red flags that should stop you",
        blocks: [
          ul(
            "The agent cannot show a RERA registration number or ID card.",
            "The listing has no permit number, or the permit does not check out.",
            "You are pressured to pay a deposit quickly before you have seen the paperwork.",
            "You are asked to pay into a personal account or anywhere other than the project escrow account.",
            "The developer cannot provide a RERA permit number, or the project is missing from the DLD registry.",
            "Commission and terms are not put in writing.",
          ),
          p("One warning sign does not prove wrongdoing, but several together mean you should pause, verify independently and consider using a different advisor."),
        ],
      },
      {
        heading: "If something goes wrong",
        blocks: [
          p("Keep every message, receipt, permit number and signed document from the start, because clear records are the strongest evidence in any dispute. If you suspect an advertisement, agent or payment request is not genuine, stop paying and tell the Dubai Land Department, which runs online complaint services for real estate matters. Do not pay a second time to resolve a first payment that went to the wrong place, and be wary of anyone who offers to recover funds for a fee. For significant sums, speak to a lawyer licensed in the UAE who can advise on your contract and the options open to you. Acting early matters, since delays can limit what can be recovered."),
        ],
      },
      {
        heading: "What a trustworthy advisor does",
        blocks: [
          ul(
            "Gives you their BRN and the company ORN without being asked, and welcomes verification.",
            "Shows net returns after fees, service charges and vacancy, not only the best case.",
            "Explains risks such as off-plan delivery delays before discussing the upside.",
            "Puts costs, commission and terms in writing and gives you time to decide.",
            "Tells you when a property is not right for you.",
          ),
          p("Reputation matters too. Ask for references, read reviews on more than one platform, and be careful with testimonials that cannot be traced to real clients."),
        ],
      },
      {
        heading: "About VIBGYOR Real Estate",
        blocks: [
          p("Ashish Lalwani is a real estate advisor at VIBGYOR Real Estate, a Dubai brokerage with ORN 1881. According to its Property Finder profile, the company began in 2010 as Jain Homes and rebranded as VIBGYOR Real Estate in February 2017, with offices in Motor City, Barsha Heights and Arjan. You do not need to take this on trust: the ORN can be checked through the DLD, and any advisor you consider should be happy for you to do the same."),
        ],
      },
    ],
    faqs: [
      {
        question: "How do I check a Dubai real estate agent is licensed?",
        answer: "Ask for the agent's RERA registration number and ID card, then verify it through the Dubai REST app or the Dubai Land Department portal. Also check the brokerage's licence and the advertisement's Trakheesi permit before sharing documents or paying.",
      },
      {
        question: "What is a Trakheesi permit?",
        answer: "Trakheesi is the Dubai Land Department system for advertising permits and licences in real estate. A valid permit is required before a listing is marketed, and you can verify licences and permits through the DLD website.",
      },
      {
        question: "Where should I send payments when buying off-plan in Dubai?",
        answer: "Off-plan payments should go into the project's escrow account, not directly to the developer or an agent. Verify the account number and account-holder name through official channels, and keep every payment instruction and receipt.",
      },
      {
        question: "What are the red flags when buying property in Dubai?",
        answer: "Warning signs include an agent who cannot show a RERA registration number, a listing without a permit, pressure to pay quickly, requests to pay outside the escrow account, and refusal to put terms and commission in writing.",
      },
    ],
    sources: [
      "Dubai Land Department, Verify License and Permits service (Trakheesi) and Dubai REST app (dubailand.gov.ae)",
      "Dubizzle, Legal checklist for off-plan property in Dubai (RERA ID card, written agreement, SPA terms)",
      "Property Finder Partner Hub, Fundamentals every agent needs to know about off-plan deals in Dubai (Trakheesi, Oqood)",
      "Fam Properties, How to verify a Dubai developer and off-plan project (retain payment records)",
      "Real Estate Club Dubai, How to verify a Dubai developer before buying off-plan",
      "Property Finder, VIBGYOR Real Estate company profile (company history and offices)",
    ],
  },
];

export const getInsight = (slug: string) => INSIGHTS.find((i) => i.slug === slug);

export const insightUrl = (slug: string) => `${SITE_URL}/insights/${slug}`;

export const insightImageUrl = (insight: Insight) => `${SITE_URL}${insight.image}`;

/** Estimated from the article body at 200 words per minute. */
export function readingMinutes(insight: Insight): number {
  const words = insight.sections
    .flatMap((s) => [s.heading, ...s.blocks.flatMap((b) => (b.kind === "p" ? [b.text] : b.items.map((i) => `${i.lead ?? ""} ${i.text}`)))])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatInsightDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
