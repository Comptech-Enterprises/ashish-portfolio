export const SITE = {
  name: "Ashish Lalwani",
  company: "Vibgyor Real Estate",
  tagline: "Always the right investment.",
  instagram: "https://www.instagram.com/ashishlalwanidubai/",
  website: "https://ashishlalwani.com/",
  linkedin: "https://www.linkedin.com/in/ashishlalwani",
};

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#areas", label: "Areas" },
  { href: "#dubai-it", label: "Dubai IT" },
  { href: "#community", label: "Community" },
  { href: "#insights", label: "Blog" },
];

export const COMMUNITIES = [
  { value: "", label: "Any community" },
  { value: "downtown-dubai", label: "Downtown Dubai" },
  { value: "dubai-marina", label: "Dubai Marina" },
  { value: "palm-jumeirah", label: "Palm Jumeirah" },
  { value: "business-bay", label: "Business Bay" },
  { value: "jumeirah-village-circle", label: "Jumeirah Village Circle" },
  { value: "dubai-hills-estate", label: "Dubai Hills Estate" },
];

export const SERVICES = [
  {
    title: "Residential",
    text: "Apartments, villas and townhouses in Dubai’s most loved neighbourhoods. Buy, sell or rent with a clear-eyed view of value.",
    icon: "M8 30L32 8l24 22M14 26v30h36V26M26 56V38h12v18",
  },
  {
    title: "Commercial",
    text: "Offices, retail and mixed-use spaces positioned where business moves. Lease or acquire with confidence.",
    icon: "M12 56V12h24v44M36 24h16v32M20 20h8M20 30h8M20 40h8M42 34h4M42 44h4M6 56h52",
  },
  {
    title: "Investment",
    text: "Yield-driven off-plan and ready properties, matched to your goals. Always the right investment, never just any.",
    icon: "M6 52L22 34l10 10 24-28M40 16h16v16",
  },
];

export const AREAS = [
  {
    name: "Downtown Dubai",
    text: "Icon towers, fountains and the beating heart of the city.",
    image: "/assets/instagram/post-1.jpg",
  },
  {
    name: "Dubai Marina",
    text: "Waterfront living, yachts and a skyline that never sleeps.",
    image: "/assets/instagram/post-3.jpg",
  },
  {
    name: "Palm Jumeirah",
    text: "Beachfront villas and iconic residences on the world’s famous island.",
    image: "/assets/instagram/post-2.jpg",
  },
  {
    name: "Business Bay",
    text: "Canal-side towers where work, luxury and investment meet.",
    image: "/assets/instagram/post-5.jpg",
  },
  {
    name: "Jumeirah Village Circle",
    text: "Smart-value communities with strong rental returns.",
    image: "/assets/instagram/post-6.jpg",
  },
  {
    name: "Dubai Hills Estate",
    text: "Green, golf-side family living with modern amenities.",
    image: "/assets/instagram/post-4.jpg",
  },
];

/** Video placeholders. Set src (mp4 / embed url) to activate a slot. */
export const VIDEOS = [
  { title: "Ashish means Blessing", src: "https://pub-c1e7d07d1d1e4bafa7718ed601c0bf59.r2.dev/videos/reel-instagram-1.mp4" },
  { title: "Al Maktoum Airport Expansion", src: "https://pub-c1e7d07d1d1e4bafa7718ed601c0bf59.r2.dev/videos/al-maktoum-airport.mp4" },
  { title: "KYA & KYD", src: "https://pub-c1e7d07d1d1e4bafa7718ed601c0bf59.r2.dev/videos/reel-instagram-2.mp4" },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQS: FaqItem[] = [
  {
    question: "Who is Ashish Lalwani, Dubai real estate advisor?",
    answer:
      "Ashish Lalwani is General Manager of VIBGYOR Real Estate LLC, advising families, NRIs, HNIs and international investors on residential, commercial and investment property across six Dubai communities. A Dubai real estate advisor with 23+ years of experience, he arrived in 2003.",
  },
  {
    question: "How do I book a private property consultation with Ashish Lalwani?",
    answer:
      "A private consultation with Ashish Lalwani is requested by email to ashish@vibgyorrealestate.com or WhatsApp to +971 50 436 1285. Clients share five details: budget, purchase goal, preferred Dubai communities, off-plan or ready preference and country of residence.",
  },
  {
    question: "What rental yield and ROI can Dubai property investors expect in 2026?",
    answer:
      "Dubai apartments typically yield 5% to 8% gross annually. Ashish Lalwani’s late-2026 estimates: JVC 8.2%, Business Bay 7.1%, Dubai Hills 6.9%, Dubai Marina 6.8%, Downtown 5.6%, Palm Jumeirah 5.3%. Service charges and vacancy often cut net yield by 1.5 to 2.5 points.",
  },
  {
    question: "What is VIBGYOR Real Estate in Dubai?",
    answer:
      "VIBGYOR Real Estate LLC is a Dubai brokerage (RERA ORN 1881) formed in 2010 as Jain Homes Real Estate and rebranded in February 2017. It offers residential and commercial sales, leasing and investment advisory from offices in Motor City, Barsha Heights and Arjan.",
  },
];
