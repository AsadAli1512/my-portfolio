
export const caseStudies = [
  {
    title: "JobShob",
    subtitle: "AI recruitment platform, my final-year project",
    url: "https://jobshob.me",
    tag: "Team project, live",
    intro:
      "A two-sided hiring platform that our team of three built at CUST. Candidates apply; recruiters get a shortlist that AI agents have already screened and interviewed. I built the React front end.",
    problem:
      "Recruiters lose most of their time in the first round: reading CVs, booking interview slots and running the same intro call again and again.",
    approach: [
      "Four AI agents: CV scoring against the job, interview scheduling, a live interview, and a written report",
      "My part: the React front end for both candidates and recruiters",
      "Live text and audio interview screens wired to the agent back end",
    ],
    outcome:
      "Live at jobshob.me. Recruiters open a shortlist that's already screened, interviewed and written up, with every candidate judged on the same criteria.",
    tech: ["React", "AI Agents", "LangGraph", "n8n", "PostgreSQL"],
  },
  {
    title: "Evergreen Services",
    subtitle: "Multi-location website for a junk removal and demolition company",
    url: "https://callevergreenservices.com",
    tag: "Client website",
    intro:
      "A South Florida dumpster rental, junk removal, demolition and excavation company with six Google Business listings. Each listing now has its own page, so a customer searching in that area lands on the right one.",
    problem:
      "Six listings across Broward and Miami-Dade, each with its own address and phone number, and more on the way. One generic website gave none of them a page worth linking to.",
    approach: [
      "A page for each listing, with its exact business details and content written for that area",
      "Pages built from plain content files and checked at build time for missing details and duplicates",
      "Schema, page titles and a sitemap generated for every page",
      "Quote form that emails each lead and keeps a backup on the server",
      "Deploys from GitHub to a VPS behind Cloudflare, with an automatic rollback if a release fails",
    ],
    outcome:
      "Delivered and accepted, and the client came back for more sites. Adding a new location is one content file and a deploy, with no database to pay for.",
    tech: ["Next.js", "Tailwind CSS", "Local SEO", "GitHub Actions", "Cloudflare"],
  },
];

export const projects = [
  {
    title: "Content Library & Store",
    desc: "A content library and equipment store with customer accounts, cart, checkout and an admin panel for products, orders and media.",
    note: "Private client project",
    tech: ["Next.js", "PostgreSQL", "Drizzle ORM"],
  },
  {
    title: "WhatsApp Interview Agent",
    desc: "An interview agent that runs entirely over WhatsApp, built as an n8n workflow. Candidates are screened in the app they already use.",
    link: "https://github.com/AsadAli1512",
    tech: ["n8n", "WhatsApp API"],
  },
  {
    title: "LangGraph AI Agent",
    desc: "An agent with memory between sessions, built on LangGraph with a Supabase and PostgreSQL data layer.",
    link: "https://github.com/AsadAli1512/Langgraph-AI-Agent",
    tech: ["LangGraph", "Next.js", "Supabase"],
  },
  {
    title: "Conversational AI Chatbot",
    desc: "A React and Flask chatbot routed through OpenRouter, so the AI model can be swapped without touching the app.",
    link: "https://github.com/AsadAli1512/conversational-AI-chatbot",
    tech: ["React", "Flask", "Python", "OpenRouter"],
  },
  {
    title: "Restaurant Menu Manager",
    desc: "A MERN app for managing a restaurant menu: categories, create and edit flows, and MongoDB Atlas behind it.",
    link: "https://github.com/AsadAli1512/MERN-Restaurant-Menu-Management-App-using-MERN",
    tech: ["MongoDB", "Express", "React", "Node.js"],
  },
];

export const liveSites = [
  {
    name: "Captain's Boat Removal & Salvage",
    trade: "Boat removal, South Florida and Tampa Bay",
    url: "https://captainsboatservices.com/",
    image: "/work/captains.webp",
    icon: "/work/captains-icon.png",
    desc: "45 pages for a company with eight Google listings. Each listing has its own page, and the quote form takes photos of the boat.",
  },
  {
    name: "The Hoarding Cleanup Company",
    trade: "Hoarding cleanup, South Florida",
    url: "https://thehoardingcleanupcompany.com/",
    image: "/work/hoarding.webp",
    icon: "/work/hoarding-icon.png",
    desc: "A calm, respectful site for a sensitive service, with pages for each service, the people it helps, the areas it covers, and guides.",
  },
  {
    name: "Prime Offer Home Buyers",
    trade: "Cash home buyer, Florida",
    url: "https://primeofferbuyers.com/",
    image: "/work/primeoffer.webp",
    icon: "/work/primeoffer-icon.png",
    desc: "A lead site with a two-step cash offer form. Every lead goes straight to the team by email, with spam protection.",
  },
  {
    name: "Evergreen Services",
    trade: "Junk removal, dumpsters and demolition, South Florida",
    url: "https://callevergreenservices.com/",
    image: "/work/evergreen.webp",
    icon: "/work/evergreen-icon.png",
    desc: "A page for each of six Google Business locations, with a quote form that emails every lead.",
  },
];
