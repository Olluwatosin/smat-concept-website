/**
 * FAQ content, lifted out of the client component so the server page can emit
 * FAQPage structured data from the same source. Previously the questions lived
 * only inside faq/Client.tsx and no schema was produced at all.
 */

export type FaqItem = { q: string; a: string };
export type FaqGroup = { category: string; items: FaqItem[] };

export const faqs = [
  {
    category: "Getting Started",
    items: [
      {
        q: "How do I get started with SMAT Concept?",
        a: "Start by booking a free discovery call via our Contact page or WhatsApp. We'll spend 30–60 minutes understanding your goals, existing systems, and challenges. From there we propose a scope, timeline, and investment — all before you commit to anything.",
      },
      {
        q: "Is the first consultation really free?",
        a: "Yes, completely free. No strings attached. We invest in the discovery phase because we want to make sure we're the right fit for your project before either side commits.",
      },
      {
        q: "How long does a typical project take?",
        a: "It depends heavily on scope. A landing website: 2–3 weeks. A full web application or custom AI workspace: 6–12 weeks. IoT installations (smart farming, home automation): 1–4 weeks depending on site conditions. We always give a firm timeline before work starts.",
      },
    ],
  },
  {
    category: "Pricing & Payments",
    items: [
      {
        q: "Why don't you list prices on the website?",
        a: "Every client's needs are different. A startup needs something different than an enterprise — and charging everyone the same flat rate would be unfair in either direction. We scope each project individually and give you a detailed breakdown before any commitment.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept bank transfers (Nigerian banks), Paystack, Flutterwave, and international wire transfers. We typically structure projects as 50% upfront and 50% on delivery, though we can discuss milestone-based payments for larger engagements.",
      },
      {
        q: "Do you offer retainer or ongoing support plans?",
        a: "Yes. Many clients retain us for monthly maintenance, feature additions, data analysis reports, or ongoing IT support. Retainer rates are discussed at the end of the initial project.",
      },
    ],
  },
  {
    category: "Services & Capabilities",
    items: [
      {
        q: "Can you work with our existing systems and software?",
        a: "Almost always yes. We regularly integrate with existing CRMs, ERPs, accounting software, and databases. Our engineers assess your current stack during discovery and design a solution that works with — not against — what you have.",
      },
      {
        q: "Do you only serve Nigerian companies?",
        a: "No. We work with clients across West Africa and internationally. Our physical installation services (IoT, home automation, networking) are focused on Nigeria, but software development, data analysis, and AI workspace projects are delivered remotely worldwide.",
      },
      {
        q: "What industries have you worked in?",
        a: "Logistics and verification, fintech, agriculture, education, hospitality, retail, government agencies, and healthcare. Our cross-industry experience means we bring battle-tested patterns from other sectors to every new client.",
      },
      {
        q: "Do you do hardware as well as software?",
        a: "Yes. For smart farming, home automation, CCTV, IoT, and energy solutions, we handle both the physical hardware installation and the software platform that controls and monitors it. End-to-end.",
      },
    ],
  },
  {
    category: "Process & Delivery",
    items: [
      {
        q: "Will I be able to see progress during the project?",
        a: "Yes. We work in weekly sprints and share updates — demos, screenshots, or staging environments — so you always know where things stand. No radio silence for months then a big reveal.",
      },
      {
        q: "What happens after the project is delivered?",
        a: "All our projects include a 30-day post-launch support window at no extra cost. After that, we offer retainer plans or ad-hoc support billed hourly. We don't just build and disappear.",
      },
      {
        q: "Do you provide training for our team?",
        a: "Yes. Every delivery includes documentation and a handover session where we train whoever will use or manage the system. For complex platforms, we offer extended training packages.",
      },
    ],
  },
  {
    category: "Data & Security",
    items: [
      {
        q: "How do you handle our data and confidentiality?",
        a: "We sign NDAs before any sensitive information is shared. Client data is handled with strict access controls — only the engineers assigned to your project ever see it. We don't store client data beyond what's needed for the project.",
      },
      {
        q: "Are your applications secure?",
        a: "Security is built in from the start, not bolted on. We follow OWASP best practices, implement proper authentication and authorization, use encrypted connections, and perform security reviews before launch.",
      },
    ],
  },
];

/** Flattened for schema.org FAQPage, which takes a single question list. */
export const allFaqItems = () =>
  faqs.flatMap((group) => group.items.map((i) => ({ question: i.q, answer: i.a })));
