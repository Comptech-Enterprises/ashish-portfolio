import type { FaqItem } from "./content";

export type InsightBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; ordered?: boolean; items: { lead?: string; text: string }[] }
  | { kind: "table"; headers: string[]; rows: string[][] };

/** A plain-text source, or a linked one with a note on what it supports. */
export type InsightSource = string | { label: string; url: string; usedFor: string };

export type InsightSection = { heading: string; blocks: InsightBlock[] };

export type Insight = {
  slug: string;
  /** Article headline (H1 and structured data). */
  title: string;
  /** SEO title tag, kept under 60 characters. */
  metaTitle: string;
  /** Meta description and card summary. */
  description: string;
  /** Opening summary shown under the headline. */
  intro: string;
  /** Optional caveat shown beneath the opening summary. */
  note?: string;
  /** Short summary points shown above the first section. */
  takeaways: string[];
  category: string;
  datePublished: string;
  dateModified: string;
  image: string;
  imageAlt: string;
  /** Alt text for the two photos inside the article, in order. */
  figureAlts: [string, string];
  sections: InsightSection[];
  faqs: FaqItem[];
  sources: InsightSource[];
  /** Slugs of related articles, in display order. */
  related: string[];
};

export const SITE_URL = "https://ashishlalwani.com";

export const INSIGHT_AUTHOR = {
  name: "Ashish Lalwani",
  jobTitle: "Real Estate Advisor",
  byline: "Real Estate Advisor, VIBGYOR Real Estate (ORN 1881)",
  organization: "VIBGYOR Real Estate",
};

/** Covers are 1200x630 (1.91:1, the standard link-preview ratio); inline figures are 1600x1000. */
export const INSIGHT_COVER_SIZE = { width: 1200, height: 630 } as const;
export const INSIGHT_FIGURE_SIZE = { width: 1600, height: 1000 } as const;

export const INSIGHT_DISCLAIMER =
  "This article is general information, not financial, legal or tax advice. Verify figures and rules with the Dubai Land Department before you decide.";

const p = (text: string): InsightBlock => ({ kind: "p", text });
const ul = (...items: string[]): InsightBlock => ({ kind: "list", items: items.map((text) => ({ text })) });
const ol = (...items: [string, string][]): InsightBlock => ({
  kind: "list",
  ordered: true,
  items: items.map(([lead, text]) => ({ lead, text })),
});

const tbl = (headers: string[], ...rows: string[][]): InsightBlock => ({ kind: "table", headers, rows });

/** Artwork lives in /public/images/insights: one banner and two inside photos per article. */
export const INSIGHTS: Insight[] = [
  {
    slug: "buying-property-in-dubai",
    title: "How to Buy Property in Dubai: A 2026 Guide for Foreign Buyers",
    metaTitle: "How to Buy Property in Dubai: 2026 Guide for Foreign Buyers",
    description:
      "How to buy property in Dubai as a foreigner: freehold areas, 7 steps, the 4% DLD fee, off-plan vs ready, Golden Visa rules and checks before you pay.",
    intro:
      "Yes, foreigners can buy property in Dubai, but only in designated freehold areas. The path runs from picking an area to a title deed registered with the Dubai Land Department (DLD). Plan on about 4% of the price for the DLD fee, plus admin fees, agent commission and service charges, and check the agent, the developer and the escrow account before you send any money.",
    category: "Buyer Guide",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: "/images/insights/insight-buying-property-in-dubai-banner.jpg",
    imageAlt: "Laptop showing Downtown Dubai and the Burj Khalifa beside the title How to Buy Property in Dubai",
    figureAlts: [
      "House keys beside a model house, with the note: 7 steps from setting a budget to collecting the title deed",
      "Construction site labelled off-plan next to a finished villa labelled ready, comparing when buyers can inspect and receive the title deed",
    ],
    related: ["dubai-golden-visa-through-property", "dubai-real-estate-market-2026", "trust-in-dubai-real-estate"],
    takeaways: [
      "Foreigners can buy property in Dubai, but only in freehold areas. Check the exact unit with the Dubai Land Department (DLD), not just the neighbourhood.",
      "The DLD transfer fee is 4% of the purchase price. Agent commission and yearly service charges come on top.",
      "Buying off-plan in Dubai? Pay into the project's escrow account, never to the agent or developer directly.",
      "Property worth AED 2 million or more can qualify you for the UAE Golden Visa.",
    ],
    sections: [
      {
        heading: "Can foreigners buy property in Dubai?",
        blocks: [
          p("Foreigners can buy property in Dubai, but only in areas designated as freehold. According to the UAE government portal, foreign ownership is permitted in these areas, and Law No. 7 of 2006 created the legal framework. In a freehold area, the Dubai Land Department (DLD) registers the buyer as owner and issues a title deed, the legal proof of ownership. More than 70 areas qualify, including Downtown Dubai, Palm Jumeirah, Business Bay, Dubai Motor City, Dubai Sports City and International City. Buyers can live in the UAE or abroad, and owners can sell, lease or pass the property to heirs. Not every district is open. Umm Suqeim and Jumeirah, for example, are non-freehold areas reserved for Emiratis and GCC nationals. Ownership rules vary by plot, project and title, so confirm each unit's status through the DLD's Property Status Enquiry service or the Dubai REST app before reserving."),
        ],
      },
      {
        heading: "How does the Dubai property buying process work?",
        blocks: [
          p("The Dubai property buying process has seven steps, from setting a budget to collecting the title deed."),
          ol(
            ["Set the goal and total budget.", "Decide whether the purchase is for living, rent or resale, and budget the full cost."],
            ["Choose a freehold area and property type.", "Match the community to the goal, then shortlist unit types."],
            ["Verify the agent.", "Confirm RERA registration through the Dubai REST app or DLD portal, and sign a written brokerage agreement."],
            ["Reserve the unit.", "Off-plan buyers pay a deposit and sign the sale and purchase agreement (SPA), showing the project's DLD registration and escrow account. Ready-property buyers sign a memorandum of understanding."],
            ["Pay through the right channel.", "Off-plan payments go to the project escrow account. Ready transfers happen at a DLD-approved trustee centre."],
            ["Register the sale.", "Off-plan units are recorded in the DLD's Oqood system. Ready sales are registered at the trustee centre."],
            ["Collect the title deed.", "Ready property receives the deed after transfer, and off-plan property after handover."],
          ),
        ],
      },
      {
        heading: "Should you buy off-plan or ready property in Dubai?",
        blocks: [
          p("Off-plan means buying a unit before the building is finished. Payments are usually staged, and the title deed arrives only at handover, so delivery risk stays with the buyer. Ready property can be inspected, transferred and usually rented or occupied soon after purchase. Off-plan made up 70.7% of Dubai residential transactions and 63.2% of sales value in Q3 2026, according to Consultancy-ME, but its share of transaction volume slipped from 75.9% the quarter before. In villas, completed-property sales of AED 13.18 billion beat off-plan villa sales of AED 12.88 billion. Off-plan buyers should confirm the developer, the project registration and the escrow account first. Ready-property buyers should check the title deed, the service-charge history and anything the seller must still clear, such as a mortgage or a developer no-objection certificate (NOC). Buyers comparing the two routes should first set a target completion date, second price in the extra holding costs, and third decide how much delay the budget can absorb."),
        ],
      },
      {
        heading: "How much does it cost to buy property in Dubai?",
        blocks: [
          p("The largest cost is the Dubai Land Department transfer fee of 4% of the purchase price, according to Bayut and Sotheby's International Realty. The DLD shows the fee split 2% each between buyer and seller, but buyers usually pay all of it. On a AED 1,500,000 apartment, 4% equals AED 60,000. Administrative fees typically add AED 4,000 to AED 5,000, and the title deed issuance fee is AED 250. For off-plan purchases, the 4% is collected at Oqood registration, so no second transfer fee applies at handover. Budget also for agent commission, DEWA deposits, annual service charges and, for borrowers, mortgage registration and bank costs. Ask the advisor for an all-in figure in writing before reserving anything. Fees are set by the DLD and trustee centres, so check the current schedule on the day of purchase."),
        ],
      },
      {
        heading: "Can you finance a Dubai property purchase from abroad?",
        blocks: [
          p("Buyers can pay cash or finance a Dubai purchase with a mortgage. Borrowers pay a mortgage registration fee to the Dubai Land Department, plus the bank's valuation, processing and insurance charges, which differ by bank and by residency status. Written offers from at least two banks should be in hand before a unit is reserved. Many non-residents buy without relocating, and an advisor can explain how the paperwork and the transfer work remotely or on a short visit. Before money crosses a border, buyers should check remittance and reporting rules at home, because those apply wherever the property sits. A buyer in the UK, Europe or Asia, for example, should ask a local tax adviser how foreign property is reported. Keep a record of every transfer, including the bank receipt and the reference the seller or developer provided."),
        ],
      },
      {
        heading: "Does buying property in Dubai get you a visa?",
        blocks: [
          p("Property worth at least AED 2 million qualifies for the 10-year Golden Visa, whether the property is one home or several, and under 2026 rules off-plan and mortgaged property can count. In February 2026 the UAE removed the earlier AED 1 million upfront payment requirement, so eligibility now rests on the registered value, according to Gulf News. Sole owners can also apply for the two-year investor visa with no minimum property value, while joint owners need a share worth at least AED 400,000 each, according to Middle East Briefing. Rules have changed several times in 2026, so confirm the current requirements with the DLD before choosing a property for residency reasons. A visa works best as a bonus on a sound purchase. Our separate Golden Visa guide covers the full application process, documents and fees."),
        ],
      },
      {
        heading: "What mistakes do Dubai property buyers make?",
        blocks: [
          p("Most costly mistakes in Dubai property purchases come from skipped checks, not from the market. A written checklist before reserving a unit prevents the five errors below, which appear repeatedly in buyer guides from Property Finder, Bayut and Dubizzle."),
          ul(
            "Budgeting for the price alone and forgetting the 4% DLD fee, service charges and commission.",
            "Paying a developer or agent directly instead of the project escrow account.",
            "Assuming an area is freehold without checking the specific unit.",
            "Skipping the written brokerage agreement and commission disclosure.",
            "Choosing an off-plan project from a brochure, without checking registration and delivery record.",
          ),
          p("Each error costs money, and each takes only minutes to prevent. The National notes that every off-plan project must have an approved escrow account and that payments should go into that account, not directly to the developer."),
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
        answer: "The main cost is the 4% Dubai Land Department fee, which buyers usually pay in full. Add roughly AED 4,000 to 5,000 in administrative fees, plus agent commission and service charges. On AED 1.5 million, the DLD fee is AED 60,000.",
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
    metaTitle: "Dubai Real Estate Market 2026: Trends and 2027 Outlook",
    description:
      "Dubai property market 2026: transactions near AED 625bn, a stabilising Q3, off-plan share at 70.7% and why 2027 supply makes project selection matter.",
    intro:
      "Dubai property activity stayed close to record levels in 2026, with transactions approaching AED 625 billion across more than 181,000 deals in the first ten months. Savills calls Q3 2026 a period of stabilisation: ready-home sales picked up while the off-plan share eased. The thing to watch for 2027 is new supply, which experts expect to widen the gap between strong and weak projects.",
    note: "Data last updated 8 December 2026. Figures come from the sources listed below and will change.",
    category: "Market Outlook",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: "/images/insights/insight-dubai-real-estate-market-2026-banner.jpg",
    imageAlt: "Laptop showing the Dubai skyline at night with a rising line, beside the title Dubai Real Estate Market 2026",
    figureAlts: [
      "Dubai skyline at night with the figure: rental activity up 16% quarter on quarter in Q3 2026, according to Savills",
      "Dubai skyline at sunset with a bar chart of homes delivered: about 46,700 in 2025, 55,000 forecast for 2026 and 75,000 forecast for 2027",
    ],
    related: ["buying-property-in-dubai", "best-areas-to-invest-in-dubai-2026", "trust-in-dubai-real-estate"],
    takeaways: [
      "The Dubai property market is steadying, not collapsing. Buyers have become pickier.",
      "Off-plan made up 70.7% of Dubai home sales in Q3 2026, according to Consultancy-ME, but ready homes are winning back share.",
      "New supply is the big question for Dubai property in 2027. Forecasts differ widely, so treat any single figure with care.",
      "Dubai rents could soften where many new homes arrive together. Choose the project as carefully as the area.",
    ],
    sections: [
      {
        heading: "How active is the Dubai property market in 2026?",
        blocks: [
          p("Dubai real estate transactions approached AED 625 billion across more than 181,000 deals in the first ten months of 2026, according to Khaleej Times, putting the year among the strongest on record. October sales value rose 18% month on month to about AED 34.8 billion, and volume rose 5%, the first monthly increase after two months of decline. Savills recorded AED 70.8 billion in residential transactions for Q3 2026. Mohamed Al Mutawa, Chairman of Al Waleed Real Estate, calls the 2026 movement a natural and healthy correction rather than a slowdown, and says investors are becoming more selective. The market stays busy but no longer rises in a straight line. Different sources report different totals, which the market-data section below explains, so compare figures only when the period and scope match. The Khaleej Times article, published on 18 November 2026, gives no price index, so price trends rest on the Savills and Consultancy-ME data below."),
        ],
      },
      {
        heading: "What happened in Dubai's property market in Q3 2026?",
        blocks: [
          p("Savills says Dubai's residential market entered a period of stabilisation in Q3 2026, with transactions, pricing and new supply all moderating after several years of strong growth. Ready-property sales strengthened, rental activity rebounded 16% quarter on quarter, and the prime segment held up despite lower volumes. Consultancy-ME reports that off-plan still made up 70.7% of transactions and 63.2% of sales value, but its share of transaction volume fell from 75.9% in the previous quarter. Sales prices stayed relatively steady even as transaction values dropped, and completed villa sales of AED 13.18 billion topped off-plan villa sales of AED 12.88 billion. Stabilisation here means slower, steadier activity, not a collapse in demand. Investors get less price momentum to lean on and more reason to focus on yield, location and project quality. Consultancy-ME, for its part, headlines the shift as a rise in ready-home sales as prices stabilise."),
        ],
      },
      {
        heading: "How will new supply affect Dubai property in 2027?",
        blocks: [
          p("New supply is the biggest swing factor for Dubai property in 2027. Dubai's residential inventory stood at roughly 935,000 units at the end of 2025, and about 46,700 homes were delivered that year, according to Khaleej Times. Forecasts reported in February 2026 pointed to around 55,000 handovers in 2026 and roughly 75,000 in 2027, while Reliant Surveyors cites about 58,581 homes scheduled for 2026. Sources differ and projects often finish late, so figures are best read as ranges. Driven Properties expects some softening in rents where new supply is heavy, while sales prices stay largely stable. An analyst quoted by Gulf News says Dubai would need roughly 40,000 new units a year to stay in balance. Al Mutawa expects higher supply in 2027 and 2028 to separate stronger projects from weaker ones. Villa prices and rents continue to outperform apartments because of limited availability, according to a consultancy cited by Khaleej Times."),
        ],
      },
      {
        heading: "Why do Dubai property market figures differ between sources?",
        blocks: [
          p("Dubai market figures differ because sources count different things. Khaleej Times cites transactions approaching AED 625 billion across more than 181,000 deals in ten months. An analysis of Dubai Land Department records by APIL Properties counts 142,740 sales records worth AED 436.44 billion between 1 January and 21 November 2026. The second figure covers sales records only, while the first appears to cover a broader set of transactions, although neither source says so outright. Savills and Consultancy-ME report quarterly residential data, which is different again. Three checks keep comparisons honest. First, match the period. Second, confirm whether the figure covers sales only or all transactions. Third, see whether the data includes off-plan, ready or both. Whenever a figure is quoted, give the source and the date, as every figure in this article does. Savills data are quarterly, APIL's cover roughly eleven months, and Khaleej Times covers ten months."),
        ],
      },
      {
        heading: "Where could investors find opportunity in Dubai in 2027?",
        blocks: [
          p("Experts quoted by Khaleej Times expect Dubai opportunities to become more concentrated in 2027. Office and retail rents have climbed because supply is limited, which supports commercial demand. Dubai South is expected to keep drawing interest, backed by the expanded Al Maktoum International Airport, and areas near future Dubai Metro extensions could see stronger investor attention. In residential, a 2026 Khaleej Times market commentary urged extra selectivity in high-volume pipelines such as Jumeirah Village Circle, and suggested tracking days on market and off-plan absorption. None of these points forecasts prices. They show where location and project quality should matter most. Commercial and emerging-area deals also carry their own risks, including longer lease cycles and slower infrastructure timelines, so the same checks apply as for any residential project. Al Mutawa's view is that opportunities in 2027 will be selective, tied to major infrastructure and emerging development areas."),
        ],
      },
      {
        heading: "What should Dubai property buyers do in 2027?",
        blocks: [
          p("Dubai buyers in 2027 face a market where supply is rising and selection matters more. Five habits protect returns, based on the figures above."),
          ul(
            "Compare projects on net yield after service charges, vacancy and purchase fees, not gross yield alone.",
            "Stress-test the rent assumption in areas with big handover pipelines.",
            "Vet the developer, the project registration and the escrow account before any off-plan purchase.",
            "Plan the exit at purchase, and check how many comparable units are launching nearby.",
            "Use dated, sourced data, and refresh the numbers before deciding.",
            "Check the handover date and the developer's delivery record, since late projects delay rent.",
            "Keep a cash buffer for a few months of vacancy in areas with heavy new supply.",
          ),
          p("Savills, Khaleej Times and Consultancy-ME all describe a market that is selective rather than weak, which supports a research-first approach."),
        ],
      },
    ],
    faqs: [
      {
        question: "Is the Dubai property market slowing in 2026?",
        answer: "Activity is moderating, not collapsing. Transactions approached AED 625 billion in ten months, and Savills calls Q3 2026 a period of stabilisation, with ready-home sales strengthening. Experts describe a healthy correction as new supply arrives and investors grow more selective.",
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
      "Gulf News, Dubai's growing population set to sustain property momentum, analysts say (40,000 units a year)",
      "APIL Properties, Dubai real estate market report 2026 (DLD sales records)",
      "Khaleej Times, Dubai real estate 2026: scarcity, smart selection and shifting demand (Driven Properties commentary)",
    ],
  },
  {
    slug: "trust-in-dubai-real-estate",
    title: "Why Trust Is the Only Currency in Dubai Real Estate, and How to Verify It",
    metaTitle: "How to Verify a Dubai Real Estate Agent: RERA, BRN, ORN",
    description:
      "How to verify a Dubai real estate agent: RERA registration, BRN, ORN, Trakheesi permits, written agreements and escrow payments, with red flags to avoid.",
    intro:
      "In Dubai real estate, trust should be checked, not assumed. Before you pay, confirm that your agent is RERA-registered, that the brokerage and the advertisement are licensed, that a written brokerage agreement states the commission, and that off-plan payments go into the project escrow account, not to a person.",
    category: "Trust & Verification",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: "/images/insights/insight-trust-in-dubai-real-estate-banner.jpg",
    imageAlt: "Phone showing a security shield beside the title Why Trust Is the Only Currency in Dubai Real Estate",
    figureAlts: [
      "Handshake with a checklist: RERA ID card and BRN, brokerage ORN, Trakheesi permit and written agreement",
      "Magnifying glass and model house on floor plans with a checklist: title deed, property status and SPA details",
    ],
    related: ["buying-property-in-dubai", "dubai-property-tax-for-foreign-investors", "dubai-golden-visa-through-property"],
    takeaways: [
      "To verify a Dubai real estate agent, check their RERA broker number (BRN) in the Dubai REST app before you send documents or money.",
      "Every property advert in Dubai needs a valid Trakheesi permit. No permit? Don't rely on the listing.",
      "Get the agent's commission in writing, inside a signed brokerage agreement.",
      "Asked to pay into a personal account? Stop there.",
    ],
    sections: [
      {
        heading: "Why does trust matter so much in Dubai real estate?",
        blocks: [
          p("Trust matters in Dubai real estate because a property purchase is usually the largest transaction a person makes, often from another country and sometimes years before the building exists. That mix makes mistakes expensive and hard to undo, so trust has to rest on checks, not on a friendly first call or a glossy brochure. Dubai gives buyers official tools to verify almost everything. The Dubai Land Department (DLD) and its regulator, the Real Estate Regulatory Agency (RERA), run the Dubai REST app and a licence-verification service called Trakheesi. In a few minutes, a buyer can confirm who is licensed to sell, what is being advertised and where the money should go. A pleasant agent who resists verification has answered the question already. Property Finder lists the Dubai REST app, the Dubai Broker app and online complaint portals among services that streamline verification, dispute filing and transaction tracking."),
        ],
      },
      {
        heading: "How do you verify a Dubai real estate agent in five checks?",
        blocks: [
          p("Five checks verify a Dubai real estate agent and brokerage before any money moves. Each check takes minutes, and a licensed advisor should happily wait."),
          ol(
            ["Agent registration.", "Ask for the RERA ID card and broker registration number (BRN), then verify the BRN in the Dubai REST app or on the DLD portal."],
            ["Brokerage licence.", "Ask for the company's ORN and check the licence with the DLD's Verify License and Permits service."],
            ["Advertisement permit.", "A valid Trakheesi permit is required before a listing is marketed, so check the permit number."],
            ["Written agreement.", "Sign a written brokerage agreement, with the commission disclosed in writing."],
            ["Payment route.", "Off-plan payments belong in the project escrow account. Keep every payment instruction and receipt."],
          ),
          p("Dubizzle's legal checklist adds that a broker's RERA ID card, written brokerage agreement and commission disclosure should all be on file before any deposit."),
        ],
      },
      {
        heading: "What should you check on the property and the contract?",
        blocks: [
          p("Verifying the agent is only half the job, because the property or project needs verification too. For a ready unit, check the title deed and the property's status through the DLD's Property Status Enquiry service or the Dubai REST app. For off-plan, ask for the project registration certificate or Oqood reference and confirm the reference with the DLD. Each sale and purchase agreement (SPA) must follow RERA's standard terms and mention both the project's DLD registration and its escrow account details, according to Dubizzle's legal checklist. Then compare the unit number, floor plan, price and payment schedule in the SPA with what was advertised. If any detail differs, get a written explanation before signing. Keep copies of the project status result, permit numbers, the SPA, the payment schedule and every receipt, as Fam Properties advises."),
        ],
      },
      {
        heading: "What are the red flags when buying property in Dubai?",
        blocks: [
          p("Six red flags should stop a Dubai property purchase until the issue is checked independently. One warning sign does not prove wrongdoing, but several together mean pausing and considering a different advisor."),
          ul(
            "The agent cannot show a RERA registration number or ID card.",
            "The listing has no permit number, or the permit does not check out.",
            "Pressure to pay a deposit before the paperwork has been seen.",
            "A request to pay into a personal account, or anywhere other than the project escrow account.",
            "The developer cannot supply a RERA permit number, or the project is missing from the DLD registry.",
            "Commission and terms are not put in writing.",
            "The unit, price or payment schedule changes between the brochure and the contract.",
          ),
          p("Real Estate Club Dubai advises walking away, without exceptions, when a developer cannot provide a RERA permit number."),
        ],
      },
      {
        heading: "What should you do if a Dubai property deal goes wrong?",
        blocks: [
          p("Records are the strongest evidence in any Dubai property dispute, so keep every message, receipt, permit number and signed document from day one. If an advertisement, agent or payment request looks unauthentic, stop paying and report the issue to the Dubai Land Department, which runs online complaint services for real estate matters. Never pay a second time to fix a first payment that went to the wrong place, and be wary of anyone offering to recover money for a fee. For larger sums, a lawyer licensed in the UAE can advise on the contract and the options available. Acting early matters, because delay can limit what is recoverable. Keep a dated log of every call and message, and avoid signing new documents under pressure while a dispute is open. The Dubai Land Department and RERA oversee brokerage licensing, project approvals, escrow compliance and dispute resolution, according to Property Finder."),
        ],
      },
      {
        heading: "What does a trustworthy Dubai property advisor do?",
        blocks: [
          p("A trustworthy Dubai property advisor behaves in five checkable ways, and reputation adds a sixth signal."),
          ul(
            "Supplies the BRN and the company ORN without being asked, and welcomes verification.",
            "Shows returns after fees, service charges and vacancy, not only the best case.",
            "Explains risks, such as off-plan delivery delays, before promoting the upside.",
            "Puts costs, commission and terms in writing and allows time to decide.",
            "Says so when a property is not right for the buyer.",
            "Welcomes questions about escrow, permits and delivery history.",
          ),
          p("Reputation counts too. Ask for references, read reviews on more than one platform, and be careful with testimonials that cannot be traced to real clients. A written all-in cost sheet is a simple test: an advisor confident in the numbers provides one before the reservation, not after."),
        ],
      },
      {
        heading: "Who is Ashish Lalwani and what is VIBGYOR Real Estate?",
        blocks: [
          p("Ashish Lalwani is a real estate advisor at VIBGYOR Real Estate, a Dubai brokerage with ORN 1881. According to its Property Finder profile, the company began in 2010 as Jain Homes and rebranded as VIBGYOR Real Estate in February 2017, with offices in Motor City, Barsha Heights and Arjan. Nobody has to take these details on trust: the ORN can be checked with the Dubai Land Department, and any advisor under consideration should welcome the same check. Buyers can contact Ashish Lalwani at ashish@vibgyorrealestate.com or on WhatsApp at +971 50 436 1285 to discuss a purchase, a rental investment or a developer shortlist, and can run every check in this guide before sharing documents or paying."),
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
  {
    slug: "dubai-golden-visa-through-property",
    title: "Dubai Golden Visa Through Property: 2026 Requirements and Application Steps",
    metaTitle: "Dubai Golden Visa Through Property: 2026 Requirements",
    description:
      "Dubai Golden Visa through property in 2026: the AED 2 million rule, off-plan and mortgaged eligibility, application steps, documents, fees and common mistakes.",
    intro:
      "You can qualify for Dubai's 10-year Golden Visa by owning property worth at least AED 2 million. It can be one home or several, and under 2026 rules off-plan and mortgaged property can count if the Dubai Land Department (DLD) valuation reaches the threshold. You apply through the DLD, then finish the medical test and Emirates ID steps with GDRFA. Check current rules and fees before you buy.",
    category: "Visa & Residency",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: "/images/insights/insight-dubai-golden-visa-through-property-banner.jpg",
    imageAlt: "Passport and a photo of the Burj Khalifa beside the title Dubai Golden Visa Through Property",
    figureAlts: [
      "Burj Khalifa with the note: AED 2 million or more on the DLD valuation is what counts",
      "View over a plane wing with a document list: title deed, DLD valuation, passport-size photo and UAE health insurance",
    ],
    related: ["buying-property-in-dubai", "dubai-property-tax-for-foreign-investors"],
    takeaways: [
      "The Dubai Golden Visa through property needs at least AED 2 million in real estate, in one home or several combined.",
      "Off-plan and mortgaged homes can qualify too. The DLD valuation counts, not the listing price.",
      "The old minimum upfront payment rule ended in February 2026, which helps buyers using a mortgage.",
      "Property worth less than that? Dubai's shorter investor visa may still be open to you.",
    ],
    sections: [
      {
        heading: "Who qualifies for the Golden Visa through property?",
        blocks: [
          p("Property worth at least AED 2 million qualifies an investor for the 10-year renewable Golden Visa. The qualifying value can come from one property or a portfolio adding up to AED 2 million, and the property can be ready, off-plan or mortgaged. The property must be freehold, located in a zone open to foreign ownership and registered in the applicant's name with the Dubai Land Department. Property registered outside Dubai cannot count toward a Dubai application, according to Ziba Property. In February 2026, authorities removed the earlier requirement to have paid AED 1 million upfront, so eligibility now rests on the registered value shown on the title deed or Oqood contract, according to Platinum List. A DLD valuation confirms that value, and Property Finder notes that a mortgaged or off-plan home still qualifies when the valuation reaches the threshold."),
        ],
      },
      {
        heading: "What changed for the Golden Visa in 2026?",
        blocks: [
          p("Two changes in 2026 reshaped the Dubai Golden Visa. First, a February 2026 policy circular removed the AED 1 million upfront payment requirement, according to Gulf News, so mortgaged and off-plan buyers no longer need to prove how much has been paid. A DLD valuation of AED 2 million or more is what counts. Second, on 11 April 2026 GDRFA Dubai and the Dubai Land Department signed an agreement to combine the Golden Visa, the retirement visa and the two-year property residency into one application channel, according to Metropolitan Group. Before the agreement, property checks happened at the DLD and visa processing at GDRFA, which often meant duplicate submissions and delays. The aim now is one login for documents, payments and status updates, according to Wego's April 2026 guide. Applicants no longer visit the DLD separately, because the system pulls property details directly from DLD records, according to Wego."),
        ],
      },
      {
        heading: "How do you apply for the Golden Visa through property?",
        blocks: [
          p("The Dubai Golden Visa application through property follows six steps."),
          ol(
            ["Buy a qualifying property.", "Choose freehold Dubai property worth AED 2 million or more, registered through a title deed or an Oqood contract."],
            ["Get the DLD valuation.", "Request the DLD document confirming value, ownership status and any registered liens."],
            ["Apply through the DLD's Golden Visa service.", "Submit the valuation and property details, which the system pulls from DLD records."],
            ["Prepare documents.", "Typically the title deed, the DLD valuation, a passport-size photo in the UAE format and health insurance valid in the UAE."],
            ["Pay the fee.", "The DLD fee is about AED 10,000 for a new visa and about AED 9,500 for renewal, according to Property Finder. Check the figure shown at application."],
            ["Finish residency steps.", "After approval, complete the medical fitness test and Emirates ID biometrics through GDRFA."],
          ),
        ],
      },
      {
        heading: "Golden Visa or two-year investor visa: which fits?",
        blocks: [
          p("The two-year investor visa, processed through the DLD's Taskeen service, suits owners whose property falls below AED 2 million. In 2026 Dubai removed the AED 750,000 minimum for sole owners, so no minimum property value applies to them, according to Middle East Briefing. Joint owners need a share worth at least AED 400,000 each. The two-year visa requires a title deed, so off-plan units qualify only after handover, while the Golden Visa accepts off-plan property that meets the AED 2 million valuation. The two-year visa is renewable but carries more limited benefits, according to Metropolitan Group. The right route depends on property value, timeline and planned length of stay. Buyers weighing both should ask the DLD which route the specific property supports before paying any deposit. According to EGSH, the two-year investor visa is the most accessible property-linked residency pathway in Dubai."),
        ],
      },
      {
        heading: "What mistakes delay a Golden Visa application?",
        blocks: [
          p("Five mistakes delay Golden Visa applications for property investors in Dubai."),
          ul(
            "Relying on the listing price. The registered value or DLD valuation is what counts.",
            "Assuming the old rule still applies. The AED 1 million upfront payment requirement was removed in February 2026.",
            "Buying outside Dubai and expecting the property to count for a Dubai visa.",
            "Leaving the property in another person's name, or with a lien that blocks the application.",
            "Starting before the documents are ready.",
            "Forgetting health insurance valid in the UAE, a standard document for the application.",
            "Assuming the loan amount sets eligibility for a mortgaged property, when the DLD valuation does.",
          ),
          p("One adviser, Qaspro Global, estimates processing at 3 to 10 business days once all documents are in. Treat the figure as a rough guide, not a promise."),
        ],
      },
      {
        heading: "Is a property bought for a visa a good investment?",
        blocks: [
          p("A property bought for a visa is a good investment only if the property itself stands up. A visa threshold is a poor reason to overpay or to pick a weak project. Start with the property: check the developer, the project registration and the escrow account for off-plan, compare the net yield, and look at new supply in the area. Dubai's residential supply is forecast to rise from about 55,000 homes in 2026 to roughly 75,000 in 2027, according to Khaleej Times. Then confirm that the purchase meets the AED 2 million rule on the DLD's valuation. Reach the threshold with a property worth owning even without the visa. That protects the buyer if rules change again, as they did more than once in 2026. Metropolitan Group notes the AED 2 million threshold is the same across all emirates, but the valuation authority and application process differ."),
        ],
      },
    ],
    faqs: [
      {
        question: "What is the minimum property value for the Dubai Golden Visa?",
        answer: "The minimum is AED 2 million. It can be one property or several combined, and in 2026 it can include off-plan and mortgaged property if the Dubai Land Department valuation reaches AED 2 million. The property must be freehold and registered in your name.",
      },
      {
        question: "Can I get the Golden Visa with a mortgaged or off-plan property?",
        answer: "Yes. Since February 2026 there is no minimum paid amount required. A mortgaged or off-plan property qualifies as long as the Dubai Land Department valuation reaches AED 2 million and the property is registered in the applicant's name.",
      },
      {
        question: "How much does the Dubai Golden Visa cost?",
        answer: "The DLD fee is about AED 10,000 for a new visa and about AED 9,500 for renewal, according to Property Finder. Amounts are approximate and can change, so confirm the current fee with the Dubai Land Department when you apply.",
      },
      {
        question: "What is the difference between the Golden Visa and the two-year investor visa?",
        answer: "The Golden Visa lasts 10 years and needs AED 2 million of property, including off-plan. The two-year visa has no minimum for sole owners, AED 400,000 per joint owner, and needs a title deed, so off-plan qualifies only after handover.",
      },
    ],
    sources: [
      "Property Finder Help Centre, How to get a UAE Golden Visa through Dubai property (eligibility, DLD fee, GDRFA steps)",
      "Gulf News, Dubai scraps minimum property value for solo investor visas, sets joint ownership floor (February 2026 circular)",
      "Metropolitan Group, DLD and GDRFA MOU for unified property residency, 2026 (11 April 2026 agreement)",
      "Wego, Dubai Golden Visa unified services 2026 (documents)",
      "EGSH, Dubai residency visas for property investors (Taskeen, 2-year visa)",
      "Middle East Briefing, Dubai Property Investor Visa 2026 (AED 750,000 minimum removed)",
      "Qaspro Global, Golden Visa property investment Dubai 2026 (processing time estimate; single-source estimate)",
    ],
  },
  {
    slug: "best-areas-to-invest-in-dubai-2026",
    title: "Best Areas to Invest in Dubai in 2026: Rental Yields Compared",
    metaTitle: "Best Areas to Invest in Dubai 2026: Rental Yields Compared",
    description:
      "Compare Dubai rental yields by area in 2026: JVC, Arjan, Dubai South, Business Bay, Marina and Downtown, plus gross vs net yield and supply risks.",
    intro:
      "Affordable, well-connected communities such as Jumeirah Village Circle (JVC), Arjan, Dubai South and Dubai Sports City tend to post some of the highest gross yields, roughly 7% to 9%, while prime areas such as Downtown Dubai and Palm Jumeirah sit closer to 5%. Gross yield is only the headline. Before you pick an area, compare net yield and look at service charges, vacancy and new supply.",
    note: "Yield figures come from published reports and vary by source, date and unit type. Verify current numbers before you invest.",
    category: "Investment Areas",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: "/images/insights/insight-best-areas-to-invest-in-dubai-2026-banner.jpg",
    imageAlt: "Map pin over a photo of Dubai Marina beside the title Best Areas to Invest in Dubai in 2026",
    figureAlts: [
      "Dubai Marina towers with the note: rough returns of 5.5% to 7% in central districts such as Business Bay and Dubai Marina",
      "Furnished living room with a list of costs that headline yields hide: service charges, vacancy periods and management fees",
    ],
    related: ["dubai-real-estate-market-2026", "buying-property-in-dubai", "trust-in-dubai-real-estate"],
    takeaways: [
      "Apartments in JVC, Arjan, Dubai South and Dubai Sports City earn gross rental yields of roughly 7% to 8%, according to Engel & Völkers.",
      "Downtown Dubai and Palm Jumeirah apartments sit closer to 5%. You're paying for the location.",
      "Compare net rental yield, not the brochure figure. Service charges and empty months eat into rent.",
      "Look at what's being built nearby, because new apartments will compete for your tenants.",
    ],
    sections: [
      {
        heading: "What are rental yields by area in Dubai in 2026?",
        blocks: [
          p("Rental yields in Dubai vary by area, but the pattern is consistent across sources. A November Property Monitor snapshot cited by Engel & Völkers put average apartment yields at 7.53% in JVC, 7.48% in Arjan, 7.28% in Dubai South, 6.33% in Business Bay, 5.92% in Dubai Marina, 5.32% in Downtown Dubai and 4.97% on Palm Jumeirah, with Dubai Sports City at 8.04% and International City at 8.94%. Bayut's H1 2026 report shows Arjan at 7.10%, Business Bay at 6.29% and Dubai Sports City at 8.12%. Khaleej Times reports gross yields of 7% to 9% in JVC, Business Bay and Dubai South. Citywide averages quoted by different sources range from about 5.5% to 7%, depending on method and property type. Global Property Guide puts the UAE national average gross yield at 4.94% in Q2 2026, down from 5.45% in Q4 2025, on a different method."),
        ],
      },
      {
        heading: "Why do affordable Dubai areas yield more?",
        blocks: [
          p("Affordable Dubai areas yield more because yield is annual rent divided by purchase price, so a lower price lifts the percentage. Commuter-friendly districts such as JVC, Arjan, Dubai Silicon Oasis and Dubai South generally outpace prime cores on gross returns, according to Binayah, partly because tenants trade a longer commute for lower rent. Studios and one-bedroom apartments usually yield more than larger units, according to Luxhabitat, because purchase prices are lower and rental demand is strong. Premium buildings command higher rents but lower yields. Central districts such as Business Bay and Dubai Marina deliver more moderate returns of roughly 5.5% to 7%, with stronger liquidity and location appeal. The three profiles suit different goals: income now, a balance of yield and liquidity, or a prime address. Dubai Silicon Oasis and International City, at the affordable end, recorded 8.11% and 8.94% in the same November snapshot."),
        ],
      },
      {
        heading: "What do headline yields hide?",
        blocks: [
          p("Headline gross yields in Dubai hide costs that reduce the real return. Service charges, vacancy periods and management fees all come out of the investor's income, and newer districts can carry higher vacancy while rental demand is still being proven. Supply matters too. Driven Properties expects high handover volumes through 2026 and 2027 to soften rents in areas with a lot of new stock, and a 2026 Khaleej Times commentary urged extra selectivity in high-volume pipelines such as JVC. Khaleej Times also reports that established locations such as Dubai Marina typically offer net returns of about 5.5% to 6.5%. Investors should compare net yields, check how many similar units are launching nearby, and judge the specific building as well as the area. A Property Monitor-based yield table is a snapshot, so rents and prices in a specific building can differ sharply from the area average."),
        ],
      },
      {
        heading: "How do you choose a Dubai investment area by goal?",
        blocks: [
          p("Choosing a Dubai investment area starts with the goal, because yield, liquidity and growth rarely peak in the same place. Four profiles cover most investors."),
          ul(
            "Rental income first: JVC, Arjan, Dubai South and Dubai Sports City, with net yield and nearby supply tested.",
            "A balance of yield and liquidity: central mid-tier areas such as Business Bay, with moderate yields and strong location appeal.",
            "A prime address: Downtown Dubai and Palm Jumeirah yield less, but suit buyers who value the location over maximum rental income.",
            "Long-term growth: areas linked to infrastructure, such as Dubai South near the expanded Al Maktoum International Airport, with the usual delivery and demand risks.",
            "Short-term rentals: one source cites up to 10% gross for furnished studios, with higher management effort.",
          ),
          p("A single metric rarely decides an area. Net yield, vacancy history and supply together give the clearer picture."),
        ],
      },
      {
        heading: "How do you check a Dubai yield before buying?",
        blocks: [
          p("Net yield equals annual rent minus service charges and other costs, divided by the full purchase cost including the 4% DLD fee and administrative fees. On a AED 1,500,000 unit, the 4% fee alone is AED 60,000. Before committing, ask for the current service charge per square foot, the rent achieved in the building and the vacancy history, then compare at least three comparable listings. For off-plan, vet the developer and the escrow account before paying a deposit. A yield figure from a brochure is a starting point, and the numbers that can be evidenced are the ones to underwrite. Ask the agent for building-level numbers, not the area average."),
        ],
      },
    ],
    faqs: [
      {
        question: "Which Dubai areas have the highest rental yields in 2026?",
        answer: "Reports point to International City, Dubai Sports City, Dubai Silicon Oasis, JVC, Arjan and Dubai South, with gross yields roughly between 7% and 9%. Yields vary by source, unit type and date, so verify current figures and compare net yield.",
      },
      {
        question: "Is JVC a good area to invest in Dubai?",
        answer: "JVC posts some of Dubai's higher gross yields, about 7.5% in one November snapshot and 7% to 9% in other reports. It also has a large pipeline of new supply, so check net yield, service charges and vacancy before buying.",
      },
      {
        question: "What is the difference between gross and net rental yield?",
        answer: "Gross yield is annual rent divided by the price. Net yield subtracts service charges and other costs and divides by the full purchase cost, including the 4% Dubai Land Department fee. Net yield is always lower, so compare areas on that figure.",
      },
      {
        question: "Are prime areas like Downtown Dubai worth it for investors?",
        answer: "Prime areas such as Downtown Dubai and Palm Jumeirah show lower yields, around 5% in one snapshot, though premium buildings command higher rents. They suit buyers who prioritise the address and the location over maximum rental income.",
      },
    ],
    sources: [
      "Engel & Völkers, Rental yield in Dubai (Property Monitor November snapshot by area)",
      "Bayut, Dubai sales market report H1 2026 (Arjan, Business Bay, Dubai Sports City yields)",
      "Khaleej Times, Dubai yields stay among world's highest as GCC property surge rolls into 2026",
      "Khaleej Times, Dubai real estate 2026: scarcity, smart selection and shifting demand (Driven Properties commentary; JVC pipeline caution)",
      "Binayah, Best areas for rental yield Dubai 2026 (affordability and commuter patterns)",
      "Luxhabitat, Highest rental yield areas in Dubai (citywide average range)",
    ],
  },
  {
    slug: "dubai-property-tax-for-foreign-investors",
    title: "Dubai Property Tax for International Investors: What You Pay in 2026",
    metaTitle: "Dubai Property Tax for Foreign Investors: 2026 Guide",
    description:
      "Dubai property tax for foreign investors in 2026: no annual property, rental income or capital gains tax for individuals, plus the fees and corporate tax traps.",
    intro:
      "Dubai charges individual investors no annual property tax, no personal income tax on rental income and no capital gains tax on residential property. That does not make ownership free. You still pay the 4% Dubai Land Department fee, service charges and a 5% municipality fee that usually falls on the tenant, and your home country may tax your Dubai income. Companies and licensed property traders face 9% corporate tax.",
    note: "Tax rules change and depend on your situation. This is general information, not tax advice. Check your own case with a qualified adviser in the UAE and in your home country.",
    category: "Tax Guide",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: "/images/insights/insight-dubai-property-tax-for-foreign-investors-banner.jpg",
    imageAlt: "Calculator showing a 4% DLD transfer fee and a photo of a villa beside the title Dubai Property Tax for Investors",
    figureAlts: [
      "Modern villa with a pool and the note: 4% Dubai Land Department transfer fee on the purchase price",
      "Glass office buildings with the note: 9% UAE corporate tax on taxable profits above AED 375,000",
    ],
    related: ["buying-property-in-dubai", "best-areas-to-invest-in-dubai-2026", "trust-in-dubai-real-estate"],
    takeaways: [
      "Individual investors pay no annual property tax in Dubai, and no UAE income tax on rent from a home they own personally.",
      "Tax-free doesn't mean cost-free. Buyers still pay the 4% DLD transfer fee, then service charges every year.",
      "The 9% UAE corporate tax is aimed at businesses, so get advice before buying through a company.",
      "Your home country may still tax your Dubai rental income. Ask an adviser there first.",
    ],
    sections: [
      {
        heading: "Is there property tax in Dubai for foreign investors?",
        blocks: [
          p("Dubai does not impose an annual property tax on residential owners, and individuals pay no personal income tax on rental income and no capital gains tax on residential property investments, according to Engel & Völkers. Khaleej Times adds that investors face no inheritance tax on real estate either. The same applies to non-residents. A non-resident individual who owns UAE real estate as a personal investment is generally not subject to UAE personal income tax on rental income, according to Global Property Guide. In plain terms, an investor who buys an apartment in a personal name, rents the apartment out and later sells at a profit pays the UAE no tax on the rent or the gain. The UAE is only one tax authority that an international investor may answer to, and that is where many investors get caught out."),
        ],
      },
      {
        heading: "What costs do Dubai property owners still pay?",
        blocks: [
          p("Calling Dubai entirely tax-free would be misleading, according to Real Estate Club Dubai. The largest cost is the 4% Dubai Land Department transfer fee on the purchase price, which usually falls on the buyer, plus administrative fees that typically add AED 4,000 to AED 5,000. Owners then pay annual service charges to the building. Dubai also charges a municipality housing fee of 5% of the annual rent, according to Chambers. For residential property, the fee is generally borne by the tenant and collected through DEWA bills, while for commercial property the owner generally pays. Borrowers add mortgage registration and bank fees. Investors comparing Dubai with another market should add up all of these charges first, because they form the real drag on net yield. Selling costs exist too, including an agent fee paid by the seller, according to Global Property Guide."),
        ],
      },
      {
        heading: "When does UAE corporate tax apply to Dubai real estate?",
        blocks: [
          p("UAE corporate tax is 9% on taxable profits above AED 375,000, and the tax targets businesses, not private landlords. Real estate investment income earned by a natural person from property held in a personal capacity is generally outside the tax, and non-resident individuals receive the same treatment as UAE residents when they hold property for long-term investment, according to China Briefing. The position changes for a licensed real estate business. Once turnover from the activity passes AED 1 million in a calendar year, the individual becomes subject to corporate tax, according to Middle East Briefing. The 9% rate also applies to profits above AED 375,000 on real estate held through a UAE tax-resident company, unless a relief applies. Investors planning to hold property through a company or foundation should take structuring advice before buying, not after."),
        ],
      },
      {
        heading: "Will your home country tax your Dubai property income?",
        blocks: [
          p("A foreign investor's tax liability is largely decided by the home country's tax authority, not by the UAE, according to Aigents Realty. A home country may tax worldwide rental income, tax gains on sale or require annual reporting of foreign property. Some countries also apply inheritance or estate rules to overseas assets, whatever the UAE position. Clean records make every one of these conversations easier: the purchase contract, DLD registration, rent receipts, service-charge statements and any sale documents. Then ask an adviser in the country of tax residence how Dubai income is reported, whether a tax treaty applies and whether moving money out of the UAE creates a filing. Ashish Lalwani and VIBGYOR Real Estate can supply transaction paperwork, but tax advice must come from a qualified adviser. First, confirm the country of tax residence. Second, ask how foreign rental income and gains are taxed there. Third, ask what must be reported each year."),
        ],
      },
      {
        heading: "Which costs belong in a Dubai net yield?",
        blocks: [
          p("Six cost lines belong in every Dubai net-yield calculation, alongside the rent."),
          ul(
            "4% Dubai Land Department fee on purchase, and about AED 4,000 to AED 5,000 in administrative fees.",
            "Agent commission, agreed in writing before the purchase proceeds.",
            "Annual service charges for the building and its facilities.",
            "The 5% municipality housing fee, usually borne by a residential tenant but owed by the owner on commercial property.",
            "Mortgage registration and bank charges when borrowing.",
            "VAT of 5% on commercial rents, according to Real Estate Club Dubai, with VAT registration once taxable supplies pass AED 375,000 in 12 months.",
          ),
          p("Our guide on rental yields by area shows how to run the numbers on a net basis. For example, AED 60,000 in DLD fee plus AED 5,000 in administrative fees on a AED 1,500,000 unit takes about 4.3% off the first-year return before any rent arrives."),
        ],
      },
    ],
    faqs: [
      {
        question: "Is there property tax in Dubai for foreign investors?",
        answer: "No annual property tax applies to residential owners in Dubai, and foreign investors pay no personal income tax on rental income or capital gains tax on residential property. You still pay the 4% Dubai Land Department fee, service charges and the municipality fee.",
      },
      {
        question: "Do I pay tax on rental income from Dubai property?",
        answer: "The UAE does not charge personal income tax on rental income for individuals, including non-residents who hold property as a passive investment. Your home country may still tax that income, so check how it treats foreign rent.",
      },
      {
        question: "Is there capital gains tax when I sell Dubai property?",
        answer: "The UAE does not impose a general capital gains tax on individuals, and gains on property held as a personal investment are generally not taxed. Companies, licensed property traders and your home country's rules can differ.",
      },
      {
        question: "When does corporate tax apply to Dubai real estate?",
        answer: "Corporate tax is 9% on taxable profits above AED 375,000 for UAE companies. Individuals become subject to it only if they run a licensed real estate business with turnover above AED 1 million in a year.",
      },
    ],
    sources: [
      "Engel & Völkers, Property tax in Dubai (no annual property, rental income or capital gains tax)",
      "Khaleej Times, Why global capital is flowing into UAE's real estate market (no inheritance tax on real estate)",
      "Global Property Guide, Guide to property taxes in the United Arab Emirates (non-resident individuals; capital gains)",
      "Chambers, Private Wealth 2026 and Real Estate 2026 (5% municipality housing fee; who bears it)",
      "China Briefing and Middle East Briefing, UAE real estate taxation: key corporate tax rules (AED 1 million turnover threshold; AED 375,000; non-resident treatment)",
      "Dubai Invest, Taxation of UAE real estate structures (9% on profits above AED 375,000 for tax-resident companies)",
      "Real Estate Club Dubai, Dubai property tax guide 2026; Landlord tax obligations in Dubai 2026 (VAT on commercial rent)",
      "Aigents Realty, Dubai property tax guide for foreign investors (home-country liability)",
      "EGSH, Cost of buying property in Dubai (administrative fees)",
    ],
  },
  {
    slug: "off-plan-developer-check-dubai",
    title: "Off-Plan Developer Check Dubai: Escrow and SPA Guide",
    metaTitle: "Off-Plan Developer Check Dubai: Escrow and SPA Guide",
    description:
      "How to check an off-plan developer in Dubai: Oqood registration, escrow account, track record, SPA clauses, default rules and the red flags to walk away from.",
    intro:
      "To check an off-plan developer in Dubai, confirm four things before any money moves: the project is registered with the Dubai Land Department (DLD) on Oqood, buyer payments go into a project escrow account, the developer's earlier projects were delivered, and the sale and purchase agreement (SPA) covers the key terms. Most checks take place in the Dubai REST app or with the DLD.",
    category: "Off-Plan",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    image: "/images/insights/insight-off-plan-developer-check-dubai-banner.jpg",
    imageAlt: "Sale and purchase agreement and a construction photo beside the title Off-Plan Developer Check Dubai",
    figureAlts: [
      "Construction workers on site with the note: the account number must match in the SPA, the Oqood registration and the DLD project sheet",
      "Hands drawing a building plan with the note: 5% is held back by the escrow agent until one year after units are registered",
    ],
    related: ["buying-property-in-dubai", "trust-in-dubai-real-estate", "dubai-golden-visa-through-property", "dubai-mortgage-non-residents"],
    takeaways: [
      "Before you reserve an off-plan property in Dubai, confirm the project is registered on Oqood, the DLD's system.",
      "The escrow account number should be identical in your contract, the Oqood registration and the DLD project record.",
      "Escrow protects your money, not your move-in date. Check whether the developer delivered past projects on time.",
      "If a promise isn't in the sale and purchase agreement (SPA), treat it as never made.",
    ],
    sections: [
      {
        heading: "Why does an off-plan developer need checking in Dubai?",
        blocks: [
          p("An off-plan buyer pays for a building that does not exist yet, usually in instalments over several years. That is the whole risk. The tower may be late, built differently from the brochure, or never finished, and the buyer holds a contract instead of a home. Dubai answers this with rules, not goodwill. Law No. 8 of 2007 requires a separate escrow account for each off-plan project, and the money buyers pay must go into it, according to Bayut. Cyril Jarnias's 25-point checklist adds that the Dubai REST app or the DLD website shows a project's developer, licence number, status, escrow account and completion percentage. Oqood is the DLD's online system where developers register off-plan sales. The rules protect buyers who check them and do very little for buyers who skip the check. Verify the developer first, before you choose the unit, the view or the payment plan."),
        ],
      },
      {
        heading: "How do you verify the project registration and escrow account?",
        blocks: [
          p("Four checks confirm that an off-plan project is registered and that buyer money has a protected home. Do them before the reservation fee leaves your account."),
          ol(
            ["Check the developer and the project.", "Look up the developer's name, licence number, project status and completion percentage in the Dubai REST app, according to Jarnias."],
            ["Get the escrow account details.", "Ask for the escrow account number and the bank name, then verify the account in the app or through DLD services."],
            ["Match the numbers.", "Compare the account number in your SPA, the Oqood registration and the DLD project sheet. Jarnias says they must match. Bayut's app route is Services, then Project Status (Mashrooi), then a project search."],
            ["Pay only into that account.", "Bayut says to pay only into the escrow account the app shows."],
          ),
          p("If the account number on a payment request differs from the one in the app, stop and ask in writing before you pay."),
        ],
      },
      {
        heading: "What does the escrow law actually protect?",
        blocks: [
          p("The escrow law protects the money, not the schedule. Under Law No. 8 of 2007, the developer opens a separate escrow account for each off-plan project, so one project's money should not be mixed with another's, according to Bayut. The escrow agent holds back 5% until one year after the units are registered to buyers, citing Articles 9 and 14. Anyone who misuses project funds faces jail, a fine of at least AED 100,000, or both. If a project stalls or is cancelled, the escrow agent consults the DLD and then either completes the project or refunds buyers, under Article 15. Escrow does not make a project finish on time. A developer can be regulated, properly funded and still six months late. Ask which bank holds the escrow account and confirm it in the Dubai REST app. The track record matters next."),
        ],
      },
      {
        heading: "How do you check a developer's track record?",
        blocks: [
          p("A developer's past projects predict its next one better than its brochure does. Sotheby's says buyers should review the developer's track record, previous handovers, construction standards and reputation for after-sales service. Jarnias's checklist asks whether the developer met earlier completion deadlines, and whether it has a history of disputes or repeated litigation. It also tells buyers to confirm that the developer is licensed."),
          ul(
            "List the developer's handed-over projects, and compare each promised handover date with the real one.",
            "Search for past disputes and repeated litigation involving the developer, as Jarnias advises.",
            "Look at what the developer built before: construction standards and after-sales service, as Sotheby's suggests.",
            "Check each current project's status and completion percentage in the Dubai REST app instead of relying on sales material.",
            "Ask earlier buyers whether their title deeds arrived on time.",
          ),
          p("Repeated gaps between promised and actual dates are a pattern, not bad luck."),
        ],
      },
      {
        heading: "What should you check in the SPA before you sign?",
        blocks: [
          p("The sale and purchase agreement (SPA) is where promises become obligations. Sotheby's says to review the payment schedule, completion date, handover provisions, default clauses, area variation wording, service charge references and resale restrictions. Jarnias adds the penalties for developer delays and the cancellation terms. Compare each with the brochure and the reservation form, line by line. Ask who registers the sale on Oqood, and when, and ask for the Oqood reference itself, not just a receipt. Jarnias says a buyer gets a full refund of escrow payments if the developer cancels the project, and that ending the contract after a developer default is possible but can be lengthy, so look for those terms in your SPA. Keep every signed page. If the developer will not put a promise in the SPA, treat the promise as unmade. A lawyer licensed in the UAE should read the contract before you sign."),
        ],
      },
      {
        heading: "What happens if you miss a payment or the developer defaults?",
        blocks: [
          p("Missing a payment does not let a Dubai developer keep your money at once. The developer must first notify the DLD, which issues a formal notice giving the buyer 30 days to settle or reach an amicable resolution, according to Khaleej Times. After that, the outcome depends on construction progress. Above 80% complete, the developer can keep the contract and pursue the balance, request a public auction, or terminate and deduct no more than 40% of the unit's value. Between 60% and 80%, it can terminate and deduct up to 40%. Below 60% but started, the deduction is up to 25%. If work has not started, the developer can deduct up to 30% of the amounts paid and must return the rest within 60 days. Where money is returned in the first two cases, it comes back within one year of termination or 60 days of a resale, whichever is earlier. Read the SPA with a lawyer before you stop paying."),
        ],
      },
      {
        heading: "Which red flags should stop an off-plan purchase?",
        blocks: [
          p("Six signals should stop an off-plan purchase until someone checks them independently. One may be a mistake. Several together are an answer."),
          ul(
            "No Oqood reference, or a reference the DLD cannot confirm.",
            "A request to pay a personal account or any account other than the project escrow account, which Jarnias calls a huge red flag.",
            "An escrow account number that differs between the SPA, the Oqood registration and the Dubai REST app.",
            "A developer that is not licensed, or a project with no RERA registration number, according to Jarnias.",
            "A record of repeated delays or litigation, which Jarnias and Sotheby's tell buyers to check.",
            "Pressure to pay a deposit before you have read the contract, or a deadline that expires within hours.",
          ),
          p("Two flags together mean pause. Ask a UAE-licensed lawyer to read the contract before the next payment, and keep every message, receipt and permit number as evidence. If a developer cannot give you a RERA registration number, walk away until it can."),
        ],
      },
    ],
    faqs: [
      {
        question: "How do I check if a Dubai developer is legitimate?",
        answer: "Ask for the project's Oqood reference and escrow account details, then confirm the developer, licence and escrow account in the Dubai REST app or with the Dubai Land Department. Also review the developer's earlier projects for delays, disputes and litigation before you reserve.",
      },
      {
        question: "Where should I pay for an off-plan property in Dubai?",
        answer: "Pay only into the project's escrow account, never into the developer's own account or a personal account. Check the account number in the Dubai REST app and against your SPA before every transfer, and keep each receipt.",
      },
      {
        question: "What is Oqood in Dubai?",
        answer: "Oqood is the Dubai Land Department's online system where developers register off-plan sales. Ask for the project's Oqood reference and escrow account details before you pay, and check that the account number matches your SPA and the Dubai REST app.",
      },
      {
        question: "Can a developer cancel my off-plan contract if I miss a payment?",
        answer: "Not immediately. The developer must notify the DLD, and the buyer then gets 30 days to settle. After that the developer may terminate and deduct up to 25% or 40% of the unit's value, depending on how far construction has progressed.",
      },
    ],
    sources: [
      {
        label: "Cyril Jarnias: Complete Checklist Before Buying in Dubai: The 25 Points You Absolutely Must Check (14 July 2026)",
        url: "https://www.jarniascyril.com/international-real-estate/invest-in-dubai-real-estate/checklist-before-buying-in-dubai-25-points/",
        usedFor: "Dubai REST app checks, escrow number match, licence, SPA terms, red flags",
      },
      {
        label: "Bayut (MyBayut): Escrow Accounts in Dubai Explained",
        url: "https://www.bayut.com/mybayut/escrow-accounts-dubai/",
        usedFor: "Law No. 8 of 2007, 5% retention, penalties, Dubai REST app steps",
      },
      {
        label: "Sotheby's International Realty Dubai: How to Buy Off-Plan Property in Dubai: Key Considerations for Buyers (22 May 2026)",
        url: "https://sothebysrealty.ae/the-journal/how-to-buy-off-plan-property-in-dubai/",
        usedFor: "Developer track record, SPA review items, project status check",
      },
      {
        label: "Khaleej Times: Missed off-plan payments in Dubai? Here's what your developer can legally do (10 October 2026)",
        url: "https://www.khaleejtimes.com/uae/legal/missed-off-plan-payments-dubai-developer-legally-do",
        usedFor: "Default process, 30-day notice, deduction caps, refund timing",
      },
    ],
  },
  {
    slug: "rent-or-buy-in-dubai",
    title: "Rent or Buy in Dubai? Guide for New Residents",
    metaTitle: "Rent or Buy in Dubai? Guide for New Residents",
    description:
      "Rent or buy in Dubai as a new resident? First-year rental costs, buying costs, a five-year cost example, tenant rules and a four-question test to decide.",
    intro:
      "Rent first if you are new to Dubai and unsure how long you will stay, and buy once your plans are settled and you can fund the costs. Renting needs about 20% to 30% of the annual rent upfront, according to JobX Dubai, while buying needs a deposit of 20% or more plus the 4% transfer fee and other charges. This guide compares the real first-year costs and the rules that protect tenants.",
    category: "Rent vs Buy",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    image: "/images/insights/insight-rent-or-buy-in-dubai-banner.jpg",
    imageAlt: "Photos of a living room labelled rent and a villa labelled buy, beside the title Rent or Buy in Dubai",
    figureAlts: [
      "Modern living room with first-year costs on top of the rent: 5% deposit, about 5% agency fee, about AED 220 for Ejari and a 5% housing fee",
      "Apartment living room with a one-bedroom Dubai Marina example: price AED 1,950,000, deposit AED 390,000 and DLD fee AED 78,000",
    ],
    related: ["buying-property-in-dubai", "dubai-mortgage-non-residents", "dubai-golden-visa-through-property", "best-areas-to-invest-in-dubai-2026"],
    takeaways: [
      "New to Dubai and unsure how long you'll stay? Rent first.",
      "Renting in Dubai usually means having 20% to 30% of the annual rent ready upfront, according to JobX.",
      "Buying a home in Dubai takes far more cash. Plan for a deposit of at least 20%, plus fees.",
      "Buying doesn't always beat renting in the early years. Run the numbers on your own plans.",
    ],
    sections: [
      {
        heading: "Should you rent or buy when you first move to Dubai?",
        blocks: [
          p("Start with how sure you are about staying. Engel & Völkers says the answer depends on lifestyle, long-term plans, financial goals and the need for flexibility. Buying offers stability, ownership and possible capital growth, while renting keeps you free to move. A new job may not last, schools and commutes shape where you want to live, and a neighbourhood feels different in person than on a listing. For many new arrivals that argues for a rental year before any purchase. Buyers should weigh upfront costs, the mortgage and service fees. Renters should plan for the deposit and a year of rent paid in advance by cheque. UBS data reported by Khaleej Times shows Dubai is cheap to buy relative to its rents, which is a reason to run the numbers, not a reason to rush. Run them again after your first year, with your own deposit, your job security and a shortlist of areas."),
        ],
      },
      {
        heading: "What does renting in Dubai cost in the first year?",
        blocks: [
          p("The advertised rent is only part of the bill. New tenants usually need 20% to 30% of the annual rent available before they get the keys. The upfront items:"),
          ul(
            "Rent, paid by post-dated cheques. Two to four cheques is the most common arrangement, and monthly payments usually cost more over the year, according to JobX.",
            "A security deposit of 5% of annual rent for unfurnished homes and 10% for furnished ones, which Property Finder calls market practice, not a legal cap.",
            "An agency fee of about 5% of annual rent, with a minimum around AED 5,000, according to JobX.",
            "Ejari tenancy registration, about AED 220 according to JobX. Property Finder calls it mandatory.",
            "The 5% housing fee, billed monthly with your DEWA account.",
            "A refundable DEWA deposit of around AED 2,000 for an apartment or AED 4,000 for a villa, according to JobX.",
          ),
          p("Ask the agent for an all-in figure in writing, and take a receipt for every payment."),
        ],
      },
      {
        heading: "What does buying cost up front and every year?",
        blocks: [
          p("Buying front-loads the cost. Engel & Völkers prices an example one-bedroom in Dubai Marina at AED 1,950,000, financed with a 20% deposit and an 80% mortgage. The buyer needs around AED 535,000 to AED 540,000 upfront once fees are added, then pays AED 8,940 a month over 25 years at an illustrative 4.8%, plus about AED 12,750 a year in service charges. Its listed items add up to roughly AED 520,000 before the mortgage arrangement fee, which it puts at up to about 1% of the loan plus VAT. Adding that fee gives the headline figure (calculated from the published numbers). The 4% DLD transfer fee alone is AED 78,000 in this example, and renting has no one-off charge of that size. Service charges vary by tower, so ask for the exact figure for the building before you reserve."),
          tbl(
            ["Item", "Amount", "What it is"],
            ["Purchase price", "AED 1,950,000", "One-bedroom, Dubai Marina example"],
            ["Deposit (20%)", "AED 390,000", "Paid from your own funds"],
            ["DLD transfer fee (4%)", "AED 78,000", "Paid to the Dubai Land Department"],
            ["Agent commission", "AED 40,950", "2% plus VAT"],
            ["Trustee and mortgage registration", "about AED 8,100", "About AED 4,200 plus about AED 3,900, plus admin fees"],
            ["Valuation and arrangement fee", "AED 2,500 to 3,500 plus up to 1% of the loan", "Valuation plus VAT; arrangement fee plus VAT"],
            ["Monthly mortgage payment", "AED 8,940", "25 years at 4.8%, illustrative"],
            ["Service charge", "AED 12,750 a year", "AED 15 per sq ft on 850 sq ft"],
          ),
        ],
      },
      {
        heading: "How long until buying beats renting in Dubai?",
        blocks: [
          p("Take the Engel & Völkers example. Buying costs about AED 1.14 million in cash over five years and leaves about AED 572,600 of equity, so the net cost is roughly AED 567,400. Renting the comparable home costs about AED 504,750. On those figures buying is still about AED 62,650 behind after five years, with no change in the property's value and before selling costs. That is calculated from the published numbers, not a forecast. UBS's Global Real Estate Bubble Index 2026 adds the wider picture, according to Khaleej Times (22 September 2026). A Dubai apartment would take about 16 years of rent to cover its price, the shortest among 23 cities, against 46 years in Zurich and 40 in Geneva. Real prices rose 0.4% in the year to the second quarter of 2026 while real rents fell 4%, and UBS still rates Dubai's bubble risk as elevated. Treat every break-even figure as an estimate."),
        ],
      },
      {
        heading: "What rules protect tenants in Dubai?",
        blocks: [
          p("Dubai's tenancy rules protect renters who use them. Ejari registration is mandatory for tenancy contracts, according to Property Finder. A landlord who wants a higher rent at renewal must give at least 90 days' written notice, and the increase must stay within the limits of the RERA Smart Rental Index, also according to Property Finder. JobX adds that the permitted rise depends on how far your current rent sits below the market average, from 0% up to a maximum of 20%. Check the index figure for your own unit before you agree to any number, and ask for the notice in writing. Keep the Ejari certificate and every cheque receipt. On handover day, photograph and video the apartment's condition and email the files to the agent, as JobX advises, so your deposit is protected if a dispute starts. JobX describes the deposit as refundable, less legitimate deductions."),
        ],
      },
      {
        heading: "How do you decide between renting and buying?",
        blocks: [
          p("Four questions settle most cases."),
          ul(
            "How long will you stay? If you are unsure, rent first. A year of renting costs little and keeps your options open. Engel & Völkers ties the decision to long-term plans and the need for flexibility.",
            "Can you fund the deposit and the costs without draining your savings? The example above needed about AED 535,000 to AED 540,000 upfront on a AED 1.95 million home.",
            "Does residency matter? The Golden Visa guide explains how property can support a residence visa.",
            "Is the job secure enough for a 25-year loan? A one-year lease is far easier to leave than a mortgage, and Engel & Völkers' equity figure ignores selling costs.",
          ),
          p("If most answers say buy, compare several areas first, as the areas guide shows, and ask a bank for your own borrowing limit. Non-residents face tighter limits, which the mortgage guide covers."),
        ],
      },
    ],
    faqs: [
      {
        question: "Is it better to rent or buy in Dubai as a new resident?",
        answer: "Rent first if you are unsure how long you will stay. Engel & Völkers says the choice depends on lifestyle, plans, finances and flexibility, and in its five-year example buying still cost about AED 62,650 more than renting.",
      },
      {
        question: "How much does it cost to rent an apartment in Dubai upfront?",
        answer: "Plan on 20% to 30% of the annual rent. That covers a security deposit of 5% to 10%, an agency fee of about 5%, Ejari registration of about AED 220, the 5% housing fee and DEWA charges, according to JobX Dubai.",
      },
      {
        question: "How much can a landlord raise rent in Dubai?",
        answer: "Only within the RERA rental index limits, and only with at least 90 days' written notice before renewal. JobX says the permitted rise depends on how far your rent sits below the market average, up to a maximum of 20%.",
      },
      {
        question: "How much money do you need to buy a home in Dubai?",
        answer: "In one Engel & Völkers example, a AED 1.95 million apartment needed about AED 535,000 to AED 540,000 upfront: a 20% deposit plus the 4% DLD fee, agent commission and bank costs. Your own bank sets the exact figures.",
      },
    ],
    sources: [
      {
        label: "Engel & Völkers Dubai: Buying vs Renting in Dubai: Which Is Better in 2026? (updated 7 September 2026)",
        url: "https://www.engelvoelkers.com/ae/en/resources/buying-vs-renting",
        usedFor: "Five-year buy and rent example, itemised costs, housing fee",
      },
      {
        label: "JobX Dubai: Renting Your First Apartment in Dubai: Ejari, Cheques, and Hidden Costs (2026)",
        url: "https://jobxdubai.com/knowledge-hub/housing/renting-first-apartment-dubai-guide",
        usedFor: "Upfront rental costs, cheques, rent-increase cap, DEWA",
      },
      {
        label: "Property Finder: Dubai Rent Payment Rules (2026)",
        url: "https://www.propertyfinder.ae/blog/paying-rent-in-dubai/",
        usedFor: "Deposit practice, Ejari, 90-day notice, Smart Rental Index",
      },
      {
        label: "Khaleej Times: Dubai among world's most affordable cities to buy a home, says UBS (22 September 2026)",
        url: "https://www.khaleejtimes.com/business/dubai-among-worlds-most-affordable-cities-to-buy-a-home-says-ubs",
        usedFor: "UBS price-to-rent and bubble-risk figures",
      },
    ],
  },
  {
    slug: "dubai-mortgage-non-residents",
    title: "Dubai Mortgage for Non-Residents: 2026 Guide",
    metaTitle: "Dubai Mortgage for Non-Residents: 2026 Guide",
    description:
      "Dubai mortgage for non-residents in 2026: loan-to-value limits, deposit, rates, fees, documents and the application steps, with a worked cost example.",
    intro:
      "Yes, non-residents can get a mortgage in Dubai, but the terms are tighter than for residents. Published limits sit at 50% of value for off-plan and 60% for ready investment property, and the maximum term is 25 years. Budget for a deposit of 40% or more, the 4% Dubai Land Department fee and bank costs. Each bank sets its own rules, so compare several.",
    category: "Mortgage",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    image: "/images/insights/insight-dubai-mortgage-non-residents-banner.jpg",
    imageAlt: "Phone showing the Dubai skyline and a 60% maximum loan-to-value, beside the title Dubai Mortgage for Non-Residents",
    figureAlts: [
      "Person signing documents with the maximum loan-to-value for non-residents: 60% on ready property and 50% on off-plan, per Westgate",
      "Downtown Dubai with the note: fixed mortgage rates for non-residents of 4.5% to 6% a year, according to Property Finder",
    ],
    related: ["buying-property-in-dubai", "off-plan-developer-check-dubai", "dubai-property-tax-for-foreign-investors", "rent-or-buy-in-dubai"],
    takeaways: [
      "Non-residents can get a mortgage in Dubai without UAE residency, but should expect a bigger deposit than residents.",
      "Non-residents can typically borrow up to 60% of the price on ready homes and 50% on off-plan, according to Westgate.",
      "Limits, rates and loan terms vary by bank, so a refusal from one isn't the final word.",
      "Compare written mortgage offers on the same price, term and fees.",
    ],
    sections: [
      {
        heading: "Can non-residents get a mortgage in Dubai?",
        blocks: [
          p("Yes. Property Finder says a non-resident mortgage lets foreign investors buy in Dubai without UAE residency, with lower loan-to-value ratios, slightly higher interest rates and more detailed approval. Engel & Völkers adds that the maximum term, 25 years, is often the same as for residents, while the down payment is higher. Each lender then sets its own appetite, and Enness Global says each bank sets its own limit for non-residents. A refusal from one bank says little about the next, because nationality, income and property type all feed into the decision. The practical difference from a resident loan is size: a bigger deposit, a higher rate and more paperwork. Ask two or three lenders, or a broker, for written terms on the exact property you are considering. Compare the offers on the same price, term and fee basis so the numbers line up."),
        ],
      },
      {
        heading: "How much can a non-resident borrow in Dubai?",
        blocks: [
          p("Loan-to-value (LTV) limits are the first number to check. Westgate reports a maximum of 60% on ready property and 50% on off-plan for non-residents, calls the off-plan figure strict and gives 25 years as the maximum term. Engel & Völkers says most banks ask for a down payment of 35% to 40%, with loan-to-value typically 60% to 65%. Property Finder is more granular: 50% to 65% for a first property up to AED 5 million, 55% to 60% above AED 5 million, and up to 50% for off-plan. Enness Global typically sees 60% to 70% and says each bank sets its own limit. The published figures differ, so ask each bank for its limit in writing. A worked example: on a AED 1.5 million ready apartment at 60% LTV, the loan is AED 900,000 and the buyer funds AED 600,000 plus fees. At 50% LTV off-plan, the buyer funds AED 750,000."),
        ],
      },
      {
        heading: "What does a non-resident mortgage cost in 2026?",
        blocks: [
          p("Fixed rates for non-residents run from about 4.5% to 6% a year, according to Property Finder, while Westgate quotes 4.85% to 5.50% on three- to five-year fixes. Variable rates are EIBOR plus a bank margin, which Westgate puts at 1.75% to 3.25% over three-month EIBOR. Three-month EIBOR was 4.19% on 12 October 2026, according to Enness Global, citing Dubai Islamic Bank. Fees add up. On a AED 1.5 million ready apartment with a AED 900,000 loan, the 4% DLD fee is AED 60,000, mortgage registration at 0.25% is AED 2,250 plus an admin fee, and a processing fee of up to 1.05% is up to AED 9,450. Property Finder puts total transaction costs at roughly 5% to 10% of the property value. Ask each bank for a written breakdown of every charge before you compare offers."),
          tbl(
            ["Cost", "Amount", "Source and notes"],
            ["Fixed interest rate", "about 4.5% to 6% a year", "Property Finder; Westgate quotes 4.85% to 5.50% on 3 to 5 year fixes"],
            ["Variable rate", "EIBOR plus bank margin", "3-month EIBOR 4.19% on 12 October 2026 (Enness Global); margin 1.75% to 3.25% (Westgate)"],
            ["DLD transfer fee", "4% of the price", "Property Finder and Enness Global"],
            ["Mortgage registration", "0.25% of the loan plus admin fee", "Paid to the DLD"],
            ["Valuation", "AED 2,500 to AED 5,000", "Property Finder"],
            ["Bank processing fee", "0.25% to 1.05% of the loan", "Property Finder"],
            ["Property insurance", "Mandatory", "Property Finder; premium varies"],
          ),
        ],
      },
      {
        heading: "Which documents do non-resident applicants need?",
        blocks: [
          p("Non-resident applications need more paperwork than resident ones, and the exact list changes by bank. Typical items:"),
          ul(
            "A passport valid for at least six months, plus proof of your home-country address dated within three months, according to Property Finder.",
            "Proof of income: a salary certificate, or two years of audited accounts if you are self-employed, with six months of original bank statements, according to Westgate. Property Finder asks for three to twelve months of statements.",
            "For business owners and the self-employed, trade licence and company ownership documents, according to Engel & Völkers.",
            "Tax returns and a home-country credit report, according to Property Finder.",
            "The signed SPA or a memorandum of understanding for a bank-approved project, once you have chosen a unit, plus proof of where the deposit came from.",
            "A power of attorney if someone applies for you remotely.",
          ),
          p("Ask each bank for its checklist before you collect papers. Everything in these lists is indicative and may change."),
        ],
      },
      {
        heading: "How do you apply for a Dubai mortgage from abroad?",
        blocks: [
          p("Six steps take a non-resident from pre-approval to title deed, and Property Finder puts the whole process at about four to six weeks."),
          ol(
            ["Get pre-approval.", "Expect seven to fourteen working days, according to Property Finder. It shows what a bank is willing to lend before you commit to a unit."],
            ["Choose the property.", "Sign the SPA or a memorandum of understanding in a development the bank has approved."],
            ["Submit the full application.", "Underwriting takes two to three weeks. Send the documents listed above."],
            ["Pass the valuation.", "The bank values the property. Ask what happens to the loan if the valuation comes in below the agreed price."],
            ["Receive final approval and disbursement.", "Check the rate type, term, fees and early settlement charges before you sign."],
            ["Register with the DLD.", "The mortgage is registered with the DLD for 0.25% of the loan plus admin fees, and the title deed is issued."],
          ),
        ],
      },
      {
        heading: "Should you choose a fixed or variable rate?",
        blocks: [
          p("Most Dubai mortgages mix both. A fixed rate holds for one to five years, then moves to a margin over EIBOR, according to Enness Global. Westgate says most non-residents choose a three-year fixed product to hedge against shifts. Check the rate after the fixed period, because that is where the cost changes. A rough guide: on a AED 900,000 loan, each extra percentage point adds about AED 9,000 a year in interest at the start. Westgate suggests testing your budget at a rate of at least 7%. Variable rates can save money when EIBOR falls and cost more when it rises. Ask each bank for the reversion rate in writing. Check exit costs too. Enness Global says the Central Bank caps early repayment at 1% of the outstanding balance or AED 10,000, whichever is lower."),
        ],
      },
      {
        heading: "What mistakes do non-resident buyers make with Dubai mortgages?",
        blocks: [
          p("Six mistakes cost non-resident buyers time or money."),
          ul(
            "Assuming resident loan-to-value limits apply. Non-residents face lower caps, and off-plan sits at about 50%. Property Finder lists 50% to 65% for a first property up to AED 5 million.",
            "Budgeting the deposit only, and forgetting the 4% DLD fee, valuation, processing fee and insurance. Property Finder puts total transaction costs at roughly 5% to 10% of the property value.",
            "Ignoring the rate reset after the fixed period, when the cost moves to EIBOR plus a margin.",
            "Forgetting the age limit. Westgate says the loan must be repaid by 65 for salaried borrowers and by 70 for the self-employed.",
            "Not asking what happens if the bank's valuation is below the price.",
            "Applying to one bank. Each sets its own limit, as Enness Global notes.",
          ),
          p("Rates, limits and fees change often. Confirm current figures with the bank before you commit."),
        ],
      },
    ],
    faqs: [
      {
        question: "Can a non-resident get a mortgage in Dubai?",
        answer: "Yes. Several UAE banks lend to foreign buyers who live abroad, within Central Bank guidelines, according to Property Finder and Engel & Völkers. Expect a larger deposit, a higher rate and more documents than a resident would face, and compare more than one bank.",
      },
      {
        question: "How much deposit does a non-resident need in Dubai?",
        answer: "Published limits suggest at least 40% for ready investment property, which is a 60% loan-to-value, and about 50% for off-plan. Property Finder lists 35% to 50% down for a first property up to AED 5 million, so confirm your bank's figure in writing.",
      },
      {
        question: "What is the maximum mortgage term for non-residents in Dubai?",
        answer: "Westgate and Engel & Völkers both give 25 years as the maximum term. Banks also set an age limit at the end of the loan. Westgate says repayment must finish by 65 for salaried borrowers and by 70 for the self-employed.",
      },
      {
        question: "What fees does a Dubai mortgage add?",
        answer: "Expect the 4% DLD transfer fee on the purchase, a 0.25% mortgage registration fee plus admin charges, a bank processing fee of up to about 1%, a valuation fee of AED 2,500 to AED 5,000 and mandatory insurance, according to Property Finder.",
      },
    ],
    sources: [
      {
        label: "Engel & Völkers Dubai: Dubai Mortgage for Non-Residents 2026: Eligibility, Documents & Banks (updated 21 September 2025)",
        url: "https://www.engelvoelkers.com/ae/en/resources/dubai-mortgage-for-non-residents",
        usedFor: "Down payment and LTV, 25-year term, documents",
      },
      {
        label: "Westgate Dubai: Non-Resident Mortgages Dubai 2026: LTV Ratios & Rates (5 April 2026)",
        url: "https://westgatedubai.com/mortgage-for-non-residents-ltv-ratios-rates-2026/",
        usedFor: "LTV split, fixed rates, EIBOR margin, age limits, stress-test rate",
      },
      {
        label: "Enness Global: Are Dubai Mortgages Interest-Free? UAE Mortgage Guide 2026 (updated 14 October 2026)",
        url: "https://www.ennessglobal.com/insights/blog/navigating-uae-mortgage-market-guide-residents-non-residents",
        usedFor: "EIBOR on 12 October 2026, fixed-to-variable structure, fees, early repayment cap",
      },
      {
        label: "Property Finder: Dubai Mortgage for Non-Residents (2026 Guide): Eligibility, Rates, Process & Requirements",
        url: "https://www.propertyfinder.ae/blog/getting-a-mortgage-in-dubai/",
        usedFor: "LTV by property type, rates, documents, fees, application steps",
      },
    ],
  },
];

/** The two photos shown inside an article, under its second and third sections. */
export const insightFigures = ({ slug, figureAlts }: Insight) =>
  figureAlts.map((alt, i) => ({ src: `/images/insights/insight-${slug}-photo-${i + 1}.jpg`, alt }));

export const getInsight = (slug: string) => INSIGHTS.find((i) => i.slug === slug);

export const insightUrl = (slug: string) => `${SITE_URL}/insights/${slug}`;

export const insightImageUrl = (insight: Insight) => `${SITE_URL}${insight.image}`;

function blockText(block: InsightBlock): string[] {
  switch (block.kind) {
    case "p":
      return [block.text];
    case "list":
      return block.items.map((i) => `${i.lead ?? ""} ${i.text}`);
    case "table":
      return [...block.headers, ...block.rows.flat()];
  }
}

/** Estimated from the article body at 200 words per minute. */
export function readingMinutes(insight: Insight): number {
  const words = insight.sections
    .flatMap((s) => [s.heading, ...s.blocks.flatMap(blockText)])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatInsightDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
