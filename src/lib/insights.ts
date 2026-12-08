import type { FaqItem } from "./content";

export type InsightBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; ordered?: boolean; items: { lead?: string; text: string }[] };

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
  category: string;
  datePublished: string;
  dateModified: string;
  image: string;
  imageAlt: string;
  sections: InsightSection[];
  faqs: FaqItem[];
  sources: string[];
  /** Slugs of related articles, in display order. */
  related: string[];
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
    metaTitle: "How to Buy Property in Dubai: 2026 Guide for Foreign Buyers",
    description:
      "How to buy property in Dubai as a foreigner: freehold areas, 7 steps, the 4% DLD fee, off-plan vs ready, Golden Visa rules and checks before you pay.",
    intro:
      "Yes, foreigners can buy property in Dubai, but only in designated freehold areas. The path runs from picking an area to a title deed registered with the Dubai Land Department (DLD). Plan on about 4% of the price for the DLD fee, plus admin fees, agent commission and service charges, and check the agent, the developer and the escrow account before you send any money.",
    category: "Buyer Guide",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: "/images/insights/insight-buying-property-in-dubai.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a gold key, representing buying property in Dubai",
    related: ["dubai-golden-visa-through-property", "dubai-real-estate-market-2026", "trust-in-dubai-real-estate"],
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
    image: "/images/insights/insight-dubai-real-estate-market-2026.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a rising bar chart, representing the 2026 property market",
    related: ["buying-property-in-dubai", "best-areas-to-invest-in-dubai-2026", "trust-in-dubai-real-estate"],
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
    image: "/images/insights/insight-trust-in-dubai-real-estate.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a gold shield and check mark, representing verified, trusted advice",
    related: ["buying-property-in-dubai", "dubai-property-tax-for-foreign-investors", "dubai-golden-visa-through-property"],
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
      "Property Finder, VIBGYOR Real Estate company profile (company history and offices): to be confirmed with the company",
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
    image: "/images/insights/insight-dubai-golden-visa-through-property.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a gold residency card, representing the Golden Visa through property",
    related: ["buying-property-in-dubai", "dubai-property-tax-for-foreign-investors"],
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
      "Affordable, well-connected communities such as Jumeirah Village Circle (JVC), Arjan, Dubai South and Dubai Sports City tend to post the highest gross yields, roughly 7% to 9%, while prime areas such as Downtown Dubai and Palm Jumeirah sit closer to 5%. Gross yield is only the headline. Before you pick an area, compare net yield and look at service charges, vacancy and new supply.",
    note: "Yield figures come from published reports and vary by source, date and unit type. Verify current numbers before you invest.",
    category: "Investment Areas",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: "/images/insights/insight-best-areas-to-invest-in-dubai-2026.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a gold map pin, representing the best areas to invest in Dubai",
    related: ["dubai-real-estate-market-2026", "buying-property-in-dubai", "trust-in-dubai-real-estate"],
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
          p("Net yield equals annual rent minus service charges and other costs, divided by the full purchase cost including the 4% DLD fee and administrative fees. On a AED 1,500,000 unit, the 4% fee alone is AED 60,000. Before committing, ask for the current service charge per square foot, the rent achieved in the building and the vacancy history, then compare at least three comparable listings. For off-plan, vet the developer and the escrow account before paying a deposit. A yield figure from a brochure is a starting point, and the numbers that can be evidenced are the ones to underwrite. For example, our worked calculation in the developer-vetting guide turns a 6.7% gross yield into a 5.4% net yield once fees and service charges are included. Ask the agent for building-level numbers, not the area average."),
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
    image: "/images/insights/insight-dubai-property-tax-for-foreign-investors.jpg",
    imageAlt: "Placeholder image: Dubai skyline at dusk with a gold tax receipt, representing property tax for foreign investors",
    related: ["buying-property-in-dubai", "best-areas-to-invest-in-dubai-2026", "trust-in-dubai-real-estate"],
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
          p("Our guides on rental yields by area and on developer vetting show how to run the numbers on a net basis. For example, AED 60,000 in DLD fee plus AED 5,000 in administrative fees on a AED 1,500,000 unit takes about 4.3% off the first-year return before any rent arrives."),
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
