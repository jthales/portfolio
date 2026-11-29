/**
 * Technology catalog. Projects and expertise areas reference these ids, so a
 * typo is a type error and every technology shows the same label everywhere.
 */
export const technologies = {
  // Frontend
  angular: { label: "Angular" },
  angularjs: { label: "AngularJS" },
  react: { label: "React" },
  nextjs: { label: "Next.js" },
  typescript: { label: "TypeScript" },
  capacitor: { label: "Capacitor" },
  i18n: { label: "i18n" },
  javascript: { label: "JavaScript" },
  html: { label: "HTML5" },
  css: { label: "CSS3" },
  ionic: { label: "Ionic" },

  // Architecture
  microFrontends: { label: "Micro-frontends" },
  singleSpa: { label: "single-spa" },

  // Backend & data
  dotnet: { label: ".NET" },
  csharp: { label: "C#" },
  java: { label: "Java" },
  nodejs: { label: "Node.js" },
  sqlServer: { label: "SQL Server" },
  mongodb: { label: "MongoDB" },
  cassandra: { label: "Cassandra" },
  dynamodb: { label: "DynamoDB" },
  restApis: { label: "REST APIs" },
  soap: { label: "SOAP" },
  ibmIib: { label: "IBM Integration Bus" },
  oauth2: { label: "OAuth 2.0 / SSO" },
  oidc: { label: "OpenID Connect" },
  php: { label: "PHP" },
  wordpress: { label: "WordPress" },

  // Cloud & delivery
  aws: { label: "AWS" },
  awsEcs: { label: "AWS ECS" },
  awsEks: { label: "AWS EKS" },
  harness: { label: "Harness" },
  datadog: { label: "Datadog" },
  azure: { label: "Azure" },
  azureWebApps: { label: "Azure Web Apps" },
  aks: { label: "AKS" },
  jenkins: { label: "Jenkins" },
  bamboo: { label: "Bamboo" },
  gcp: { label: "Google Cloud" },
  oracleCloud: { label: "Oracle Cloud" },
  docker: { label: "Docker" },
  azureDevops: { label: "Azure DevOps" },
  git: { label: "Git" },
  apigee: { label: "Apigee" },

  // Testing
  jest: { label: "Jest" },
  jasmine: { label: "Jasmine" },
  karma: { label: "Karma" },
  vitest: { label: "Vitest" },
  protractor: { label: "Protractor" },
  cypress: { label: "Cypress" },
  k6: { label: "k6" },

  // AI
  mcp: { label: "Model Context Protocol" },
  chatgpt: { label: "ChatGPT" },
  stackspotAi: { label: "StackSpot AI" },
  devin: { label: "Devin" },
  claude: { label: "Claude" },
  githubCopilot: { label: "GitHub Copilot" },

  // Collaboration
  jira: { label: "Jira" },
  figma: { label: "Figma" },
  miro: { label: "Miro" },
  agile: { label: "Agile / Scrum" },

  // Architecture documentation
  drawio: { label: "draw.io" },
  excalidraw: { label: "Excalidraw" },
  mermaid: { label: "Mermaid" },
} as const satisfies Record<string, { label: string }>;

export type TechId = keyof typeof technologies;

export function techLabel(id: TechId): string {
  return technologies[id].label;
}
