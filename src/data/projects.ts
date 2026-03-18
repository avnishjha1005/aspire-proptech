export interface Project {
  slug: string;
  name: string;
  location: string;
  type: string;
  scope: string;
  challenge: string;
  solution: string;
  results: string;
  metrics: { label: string; value: string }[];
  testimonial?: { quote: string; author: string; role: string };
}

export const projects: Project[] = [
  {
    slug: "avasa-northgate",
    name: "Avasa Northgate",
    location: "Thanisandra, North Bangalore",
    type: "Residential Apartments",
    scope: "End-to-end marketing strategy, digital campaign management, lead generation funnels, and on-ground sales execution from pre-launch through Phase 2 closeout.",
    challenge: "A new residential project in a rapidly developing corridor facing stiff competition from 8+ established developers, with limited brand awareness and a tight 6-month pre-launch window.",
    solution: "We built a comprehensive go-to-market strategy anchored in micro-market research. Our team identified the target demographic — young IT professionals and growing families — and crafted a brand narrative around premium yet accessible living. Digital campaigns across Google and Meta drove 4,200+ qualified leads in 90 days, while our on-ground team managed a 15-member sales force.",
    results: "Phase 1 achieved 92% sell-through within 5 months. Revenue exceeded projections by 18%. The success led to an immediate Phase 2 engagement with expanded scope.",
    metrics: [
      { label: "Units Sold", value: "120+" },
      { label: "Total Area", value: "1.8L sq ft" },
      { label: "Price Range", value: "₹62L – ₹1.1 Cr" },
    ],
    testimonial: {
      quote: "Aspire didn't just market our project — they understood our vision and brought it to life in a way that resonated with exactly the right buyers.",
      author: "Development Director",
      role: "Avasa Group",
    },
  },
  {
    slug: "greenfield-estates",
    name: "Greenfield Estates",
    location: "Budigere Cross, East Bangalore",
    type: "Plotted Development",
    scope: "Brand identity creation, project positioning, pre-launch campaign strategy, and channel partner activation. Achieved complete sell-out within four months of launch.",
    challenge: "A plotted development project in an emerging micro-market with limited infrastructure visibility. Buyers were skeptical about the location's growth trajectory and needed conviction to invest.",
    solution: "We positioned the project as a strategic investment play by creating compelling content around upcoming infrastructure — the proposed metro extension and ORR connectivity. Our channel partner program onboarded 40+ brokers with performance-linked incentives, while targeted NRI campaigns drove significant international interest.",
    results: "Complete sell-out in just 4 months — one of the fastest plotted development absorptions in East Bangalore that year. 35% of buyers came through our NRI outreach program.",
    metrics: [
      { label: "Plots Sold", value: "80" },
      { label: "Total Area", value: "22 Acres" },
      { label: "Price Range", value: "₹38L – ₹72L" },
    ],
  },
  {
    slug: "serene-villas",
    name: "Serene Villas",
    location: "Sarjapur Road, South Bangalore",
    type: "Premium Villas",
    scope: "Complete project launch orchestration — buyer persona research, creative production, performance marketing, CRM setup, and dedicated sales war-room support.",
    challenge: "Premium villa segment with average ticket size above ₹2.5 Cr in a market where buyers evaluate 6-8 options over 3-6 months before committing. High-touch sales approach required.",
    solution: "We designed an experience-led marketing approach with exclusive site visits, virtual walkthroughs, and curated events for shortlisted prospects. Our CRM automation ensured no lead fell through the cracks, with personalized follow-up sequences tailored to each buyer's stage in the decision journey.",
    results: "All 45 villas sold within 8 months. Average deal closure time reduced from industry average of 4.5 months to 2.8 months through our structured nurturing process.",
    metrics: [
      { label: "Villas Sold", value: "45" },
      { label: "Total Area", value: "4.2L sq ft" },
      { label: "Price Range", value: "₹2.4 Cr – ₹3.8 Cr" },
    ],
    testimonial: {
      quote: "The level of buyer engagement Aspire created was remarkable. Every prospect who visited felt like they were buying into a lifestyle, not just a property.",
      author: "Managing Partner",
      role: "Serene Developers",
    },
  },
  {
    slug: "mana-verdant",
    name: "Mana Verdant",
    location: "Jakkur, North Bangalore",
    type: "Luxury Apartments",
    scope: "Strategic repositioning of a stalled inventory phase, including refreshed branding, targeted NRI campaigns, and retargeting funnels that revived buyer interest.",
    challenge: "A luxury apartment project with 96 unsold units from a stalled Phase 2. Previous marketing efforts had yielded diminishing returns, and market perception had shifted negatively due to delivery delays in Phase 1.",
    solution: "We conducted a full brand audit and repositioned the project with fresh creative, updated pricing strategy, and a trust-rebuilding campaign that highlighted Phase 1 deliveries and resident testimonials. Our digital retargeting funnels re-engaged 2,800+ previous leads while new NRI campaigns unlocked a previously untapped segment.",
    results: "Cleared 96 units in 10 months — a result many in the market considered impossible given the project's history. NRI sales contributed 28% of total revenue.",
    metrics: [
      { label: "Units Sold", value: "96" },
      { label: "Total Area", value: "2.1L sq ft" },
      { label: "Price Range", value: "₹1.2 Cr – ₹2.6 Cr" },
    ],
  },
  {
    slug: "terra-heights",
    name: "Terra Heights",
    location: "Whitefield, East Bangalore",
    type: "Mid-Segment Residential",
    scope: "Full-stack digital lead generation, automated nurture sequences, site-visit scheduling system, and weekly performance analytics dashboards for the developer team.",
    challenge: "A large-scale mid-segment project (210+ units) in Whitefield's competitive corridor where 12+ projects were simultaneously marketing to the same buyer pool with similar value propositions.",
    solution: "We differentiated through hyper-targeted micro-campaigns — segmenting audiences by workplace proximity, income bracket, and life stage. Our automated scheduling system increased site-visit show-up rates by 40%, while weekly analytics dashboards gave the developer team real-time visibility into funnel health.",
    results: "210+ units absorbed across 14 months with consistent monthly velocity. Cost-per-qualified-lead was 35% below market average. The developer renewed for their next project before this one was fully sold.",
    metrics: [
      { label: "Units Sold", value: "210+" },
      { label: "Total Area", value: "3.5L sq ft" },
      { label: "Price Range", value: "₹48L – ₹88L" },
    ],
    testimonial: {
      quote: "What impressed us most was the data-driven transparency. We always knew exactly where we stood and what was working.",
      author: "CEO",
      role: "Terra Developers",
    },
  },
  {
    slug: "aranyam-vaishnavi",
    name: "Aranyam by Vaishnavi",
    location: "Yelahanka, North Bangalore",
    type: "Villa Plots",
    scope: "Go-to-market strategy for a nature-themed villa plot community — content-led branding, influencer outreach, experiential site events, and referral program design.",
    challenge: "A premium villa plot community with a unique nature-first positioning needed to reach environmentally-conscious HNI buyers — a niche segment that traditional real estate marketing often misses.",
    solution: "We crafted a content-led approach with documentary-style video campaigns, partnerships with sustainability influencers, and exclusive 'experience days' that let prospects immerse themselves in the property's natural landscape. Our referral program incentivized existing plot owners to bring in their network.",
    results: "64 plots sold in 7 months. The referral program alone drove 22% of sales. The project became a benchmark for nature-themed communities in Bangalore's luxury segment.",
    metrics: [
      { label: "Plots Sold", value: "64" },
      { label: "Total Area", value: "18 Acres" },
      { label: "Price Range", value: "₹55L – ₹1.3 Cr" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
