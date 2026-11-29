import type { ExpertiseArea } from "./types";

/**
 * Expertise areas. Each `practice` item must be traceable to a real project
 * or to information the author provided — no generic claims.
 * Only link projects where the area is confirmed to have been applied.
 */
export const expertise: ExpertiseArea[] = [
  {
    id: "frontend-engineering",
    title: "Frontend Engineering",
    summary:
      "Production web applications in Angular, React and Next.js with TypeScript — from customer-facing banking and rental journeys to internal operations tools.",
    skills: ["angular", "react", "nextjs", "typescript", "javascript", "capacitor", "html", "css"],
    practice: [
      "Rebuilt complete fund subscription and redemption journeys as Angular web views on IDS, Itaú's design system — for the Itaú app, reused in íon, and modernized on Bankline internet banking.",
      "Worked on the Unidas web portal and app: the complete rental flow — store, dates, vehicle, protections, account, PCI-certified card registration and reservation — plus self-service journeys and traffic fine payment.",
      "Led the frontend architecture and implementation of a React tablet app that Santander's field agents use to take micro-entrepreneurs from registration to a signed microcredit proposal.",
      "Worked on the customer portal and the back-office of Unidas Livre, a long-term car rental service: from quotes and sign-up to credit analysis, contract signing and service requests.",
      "Built the Angular interface of Santander's rewritten ATM software — with fingerprint and app-token transactions — rolled out to all of its ATMs in Brazil.",
    ],
    projects: [
      "banking-modernization",
      "latam-microcredit-platform",
      "car-rental-digital-platform",
      "long-term-rental-platform",
      "atm-modernization",
    ],
  },
  {
    id: "frontend-architecture",
    title: "Frontend Architecture",
    summary:
      "Structuring large frontends so several teams — and several products — can build without waiting on each other.",
    skills: ["microFrontends", "singleSpa", "angular", "react", "typescript", "i18n"],
    practice: [
      "Created a single-spa shell for Santander's microcredit app and split it into micro-frontends, so teams of two developers could each build a complete feature — registration, login, simulations — on their own.",
      "Helped turn a microcredit app into one codebase deployed per country for Santander in Brazil, Argentina, Peru and Colombia — i18n and a validation library parameterized by country — with a frontend team that grew to about eight developers across three countries.",
      "Built Itaú's fund journeys once on the bank's design system and reused them across two apps: the Itaú app and íon.",
    ],
    projects: ["latam-microcredit-platform", "banking-modernization"],
  },
  {
    id: "backend-apis",
    title: "Backend & APIs",
    summary:
      "Comfortable on the server when the product needs it: .NET/C#, Java and Node.js — and integrations from REST, SOAP and IBM Integration Bus to OAuth 2.0 and OpenID Connect single sign-on.",
    skills: [
      "dotnet",
      "csharp",
      "java",
      "nodejs",
      "sqlServer",
      "restApis",
      "soap",
      "ibmIib",
      "oauth2",
      "oidc",
      "dynamodb",
    ],
    practice: [
      "Maintained and improved legacy Java/JSP fund journeys for Itaú, then reverse-engineered them and rebuilt them with .NET services and Angular — 40–60% lower p95 response times.",
      "Took part in architecture decisions end to end, from consuming the mainframe product system to the customer-facing frontend.",
      "Stored short-lived operation data in DynamoDB with a time to live, so it expires automatically.",
      "Built .NET/C# services for Itaú, on platforms that handle millions of transactions a day.",
      "Worked with Java, .NET and Node.js services and SOAP integrations behind banking and financial applications.",
      "Worked on the IBM Integration Bus and Java integrations behind Santander's rewritten ATM software.",
      "Integrated the Unidas web portal with single sign-on in Angular using OAuth 2.0 and OpenID Connect, and supported the SSO's integration with the native apps.",
      "Built a bulk QR code generation application for Unidas end to end with Angular, .NET and SQL Server.",
      "Built an MCP server in Node.js and TypeScript that runs rental quotes for ChatGPT, asking for date, time and location when they are missing.",
    ],
    projects: [
      "banking-modernization",
      "car-rental-digital-platform",
      "bulk-qr-code-generation",
      "ai-vehicle-quotation-poc",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    summary:
      "CI/CD pipelines to Azure (Web Apps, then AKS) and AWS (ECS, EKS) with Azure DevOps, Harness, Jenkins and Bamboo — and Datadog once they are live.",
    skills: [
      "azure",
      "azureDevops",
      "azureWebApps",
      "aks",
      "aws",
      "awsEcs",
      "awsEks",
      "harness",
      "jenkins",
      "bamboo",
      "docker",
      "datadog",
      "gcp",
      "oracleCloud",
      "git",
      "apigee",
    ],
    practice: [
      "Built Azure CI/CD pipelines for the Unidas portal — first publishing to Azure Web Apps, then modernized to deploy on AKS.",
      "Deployed Itaú services with Harness to AWS, on both ECS and EKS.",
      "Worked with Jenkins and Bamboo pipelines for Santander.",
      "Measured a modernization in Datadog by comparing the p95 of the same services before and after: 40–60% lower.",
      "Worked with Azure DevOps and Docker across financial services and mobility projects.",
    ],
    projects: ["banking-modernization", "car-rental-digital-platform"],
    credentials: [
      { name: "Deploying Cloud Applications with Azure: Server and Database", issuer: "Alura" },
      { name: "Cloud Fundamentals, Administration and Solution Architect", issuer: "FIAP" },
      { name: "Oracle Cloud IaaS", issuer: "Alura" },
      { name: "DevOps", issuer: "FIAP" },
    ],
  },
  {
    id: "testing-quality",
    title: "Testing & Quality",
    summary:
      "Unit, end-to-end and load tests, quality practices and documentation that make a codebase easier for the next person.",
    skills: [
      "jest",
      "jasmine",
      "karma",
      "vitest",
      "cypress",
      "protractor",
      "k6",
      "drawio",
      "excalidraw",
      "mermaid",
    ],
    practice: [
      "Wrote unit tests with Jest, with Jasmine and Karma, and with Vitest.",
      "Wrote end-to-end tests with Protractor for Santander, and later with Cypress.",
      "Ran load tests with k6.",
      "Introduced code-quality practices across shared frontend code in financial applications.",
      "Helped create architecture blueprints at the start of every initiative — in draw.io, Excalidraw and Mermaid — documenting how and with whom each application communicates.",
      "Documented the PCI certification process and the resulting card architecture of the Unidas platform, so future team members have everything they need to change it.",
    ],
    projects: ["banking-modernization", "car-rental-digital-platform"],
  },
  {
    id: "ai-tooling",
    title: "AI & Developer Tooling",
    summary:
      "AI agents and integrations — from a support agent on StackSpot AI to rental quotes inside ChatGPT — and AI coding assistants in everyday development.",
    skills: ["stackspotAi", "devin", "claude", "githubCopilot", "mcp", "chatgpt", "nextjs"],
    practice: [
      "Built an agent on StackSpot AI for Itaú to make resolving the team's tickets easier.",
      "Use Devin, Claude and GitHub Copilot in day-to-day development.",
      "Built a proof of concept for Unidas that runs car rental quotes inside ChatGPT through the Model Context Protocol — with an in-chat interface in Next.js and a hand-off to the Unidas site — using simulated data.",
      "Studying for an associate degree in Artificial Intelligence.",
    ],
    projects: ["ai-vehicle-quotation-poc"],
  },
];
