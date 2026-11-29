import type { Project } from "../types";

/**
 * Case study registry. Array order is the display order on /work.
 *
 * To add a case study:
 *   1. Add an entry here (TypeScript will check every field).
 *   2. Create `src/content/projects/<slug>.mdx` with the narrative.
 *   3. Keep `status: "draft"` until every <Pending> and <Confirm> is resolved.
 *
 * Rules: no employer or consultancy names, no dates. Client and product names
 * are approved — write "for <client>", never "at <client>".
 */
export const projects: Project[] = [
  {
    slug: "banking-modernization",
    title: "Enterprise Banking Modernization",
    client: "Itaú",
    summary:
      "Complete fund subscription and redemption journeys for the Itaú app, reused in íon, Itaú's investment app, and modernized on Bankline internet banking.",
    challenge:
      "Fund subscription and redemption ran on legacy Java and JSP, and had to reach three channels: the Itaú app, the íon investment app and Bankline internet banking.",
    contribution:
      "Rebuilt the complete subscription and redemption journeys — from legacy Java/JSP to Angular web views on Itaú's design system and .NET services on AWS — built once for the Itaú app and reused in íon.",
    impact: "40–60% lower p95 response times than the legacy journeys, measured in Datadog.",
    highlight: {
      value: "40–60%",
      label: "lower p95 response times than the legacy journeys, measured in Datadog",
    },
    domain: "Banking",
    categories: ["modernization", "full-stack"],
    role: "Full-stack engineer · Angular, .NET & Java",
    stack: [
      "angular",
      "typescript",
      "dotnet",
      "csharp",
      "java",
      "awsEcs",
      "awsEks",
      "dynamodb",
      "harness",
      "datadog",
      "restApis",
    ],
    platforms: ["Itaú app", "íon investment app", "Bankline internet banking"],
    links: [
      {
        product: "Itaú app",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.itau",
        verified: true,
      },
      {
        product: "Itaú app",
        label: "App Store",
        href: "https://apps.apple.com/br/app/banco-ita%C3%BA-conta-cart%C3%A3o-e/id474505665",
        verified: true,
      },
      {
        product: "íon",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.itau.investimentos",
        verified: true,
      },
      {
        product: "íon",
        label: "App Store",
        href: "https://apps.apple.com/br/app/%C3%ADon-ita%C3%BA-investir-com-taxa-0/id1531733746",
        verified: true,
      },
      { product: "Bankline", label: "itau.com.br", href: "https://www.itau.com.br/", verified: true },
    ],
    featured: 1,
    status: "published",
  },
  {
    slug: "latam-microcredit-platform",
    title: "Microcredit Platform for Latin America",
    client: "Santander",
    summary:
      "A tablet app Santander's field agents use to take micro-entrepreneurs from registration to a signed microcredit proposal — built for Brazil, then expanded across Latin America.",
    challenge:
      "Microcredit agents needed one tool to take a customer from registration to a signed proposal, out in the field — and later, the same app had to serve Santander in four countries.",
    contribution:
      "Led the frontend architecture and implementation in React and Capacitor — including the single-spa micro-frontends and the per-country configuration that took one codebase to four countries.",
    impact:
      "Around 2,000 proposals and 600–800 new contracts a month in Brazil — and one app for Santander in four countries, presented at its headquarters in Spain as a success story.",
    highlight: {
      value: "600–800",
      label: "new microcredit contracts a month in Brazil, opened from the field",
    },
    domain: "Financial services",
    categories: ["architecture", "product"],
    role: "Frontend lead · React",
    stack: ["react", "javascript", "singleSpa", "microFrontends", "capacitor", "i18n"],
    platforms: ["Internal tablet app for field agents"],
    featured: 2,
    status: "published",
  },
  {
    slug: "car-rental-digital-platform",
    title: "Digital Car Rental Platform",
    client: "Unidas",
    summary:
      "Unidas' web portal and mobile app: the complete rental flow, self-service, traffic fine payment and single sign-on.",
    challenge:
      "Customers needed to rent a vehicle and handle the rest of their rental online — extensions and traffic fines included — instead of through the call center.",
    contribution:
      "Worked on the web portal and the app — the complete rental flow, self-service journeys and traffic fine payment — integrated the portal's SSO login in Angular with OAuth 2.0 and OpenID Connect, and documented the PCI-certified card flow.",
    impact:
      "Around 60,000 reservations a month across the site and app, with routine requests moved from the call center to online self-service.",
    highlight: { value: "~60,000", label: "reservations a month across the site and app (approximate)" },
    domain: "Mobility",
    categories: ["product", "full-stack"],
    role: "Full-stack engineer · Angular & .NET",
    stack: ["angular", "typescript", "dotnet", "oauth2", "oidc", "azureDevops", "aks"],
    platforms: ["Web portal", "Native mobile apps"],
    links: [
      {
        product: "Unidas app",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=br.com.unidas.apprac.android",
        verified: true,
      },
      {
        product: "Unidas app",
        label: "App Store",
        href: "https://apps.apple.com/br/app/unidas-aluguel-de-carros/id1436660799",
        verified: true,
      },
      { product: "Web portal", label: "unidas.com.br", href: "https://www.unidas.com.br/", verified: true },
    ],
    featured: 3,
    status: "published",
  },
  {
    slug: "atm-modernization",
    title: "Nationwide ATM Modernization",
    client: "Santander",
    summary:
      "Rewriting Santander's legacy COBOL ATM software — a new Angular interface on IBM Integration Bus and Java, with fingerprint and app-token transactions — rolled out to all of its ATMs in Brazil.",
    challenge:
      "Santander's ATMs ran on legacy COBOL software. The goal: a modern, intuitive interface — and less need for a physical card, with fingerprint or app-token authentication.",
    contribution:
      "Worked mainly on the Angular frontend, and on the integrations with IBM Integration Bus, in a team of about ten developers — starting from reverse-engineering the legacy COBOL, supported by a dedicated reverse-engineering team.",
    impact:
      "Rolled out to all of Santander's ATMs in Brazil, with better performance and less maintenance on the machines.",
    domain: "Banking",
    categories: ["modernization"],
    role: "Frontend engineer · Angular & IIB",
    stack: ["angular", "typescript", "java", "ibmIib"],
    platforms: ["All Santander ATMs in Brazil"],
    status: "published",
  },
  {
    slug: "ai-vehicle-quotation-poc",
    title: "AI-Powered Vehicle Quotation POC",
    client: "Unidas",
    summary:
      "A proof of concept for Unidas: get a car rental quote inside ChatGPT through the Model Context Protocol, then continue to the Unidas site with the quote and vehicle already selected.",
    challenge:
      "Could a car rental quotation experience work inside a conversational AI interface like ChatGPT — and hand the customer off to the site to book?",
    contribution:
      "Built the proof of concept: an MCP server in Node.js and TypeScript that runs quotes, and an in-chat interface in Next.js that shows car groups and prices — using simulated data.",
    impact:
      "Validated ChatGPT as a channel — and a way to widen Unidas' visibility on AI platforms — with simulated data, not production prices.",
    domain: "Mobility",
    categories: ["ai", "full-stack"],
    role: "Full-stack engineer · AI integration",
    stack: ["mcp", "typescript", "nodejs", "nextjs"],
    platforms: ["ChatGPT"],
    status: "published",
  },
  {
    slug: "bulk-qr-code-generation",
    title: "Bulk Vehicle QR Code Generation",
    client: "Unidas",
    summary:
      "An application for Unidas' rental branches that generates print-ready vehicle QR codes in bulk — to identify cars and run inventories.",
    challenge:
      "Each branch needed a QR code for every car — in the format and sizes print shops need, registered to the right car — without creating them one by one.",
    contribution:
      "Built the application end to end with Angular, .NET and SQL Server — from the interface to batch generation of print-ready QR codes.",
    impact: "Up to 500 print-ready QR codes per batch — typically 100 to 200 per branch, one per car.",
    highlight: { value: "Up to 500", label: "print-ready QR codes per batch" },
    domain: "Mobility",
    categories: ["full-stack"],
    role: "Full-stack engineer · End to end",
    stack: ["angular", "typescript", "dotnet", "sqlServer"],
    platforms: ["Unidas rental branches"],
    status: "published",
  },
  {
    slug: "long-term-rental-platform",
    title: "Long-term Car Rental Platform",
    client: "Unidas Livre",
    summary:
      "The customer portal and back-office of Unidas Livre, a contract-based, long-term car rental service — sales and rental workflows in one integrated platform.",
    challenge:
      "Long-term rental runs on contracts, usually for long periods, so the service needed both a customer-facing portal and a back-office where operations teams manage commercial and rental workflows.",
    contribution:
      "As the frontend engineer in a team of four, built both sides of the platform in Angular: the customer portal — plans, quotes, sign-up, contract signing and tracking, vehicle swaps and maintenance tickets — and the back-office, where contracts start and credit is analyzed.",
    domain: "Mobility",
    categories: ["product"],
    role: "Frontend engineer · Angular",
    stack: ["angular", "typescript", "dotnet"],
    platforms: ["Customer portal", "Back-office"],
    links: [
      {
        product: "Customer portal",
        label: "livre.com.br",
        href: "https://www.livre.com.br/",
        verified: true,
      },
    ],
    status: "published",
  },
];
