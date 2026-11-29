import type { Article } from "./types";

/**
 * Medium articles to feature under "Engineering insights", in display order.
 * Titles and URLs exactly as published; set `verified: true` to publish.
 */
export const articles: Article[] = [
  {
    title: "Micro-frontends in Angular: When They Help (and When They Don’t)",
    url: "https://medium.com/@thaleshenriquesillva/micro-frontends-in-angular-when-they-help-and-when-they-dont-7a532f8ad8be",
    lang: "en",
    topics: ["Micro-frontends", "Angular"],
    verified: true,
  },
  {
    title: "Angular moderno em projetos enterprise: práticas que realmente fazem diferença",
    url: "https://medium.com/@thaleshenriquesillva/angular-moderno-em-projetos-enterprise-pr%C3%A1ticas-que-realmente-fazem-diferen%C3%A7a-a0b952873c97",
    lang: "pt-BR",
    topics: ["Angular", "Enterprise"],
    verified: true,
  },
  {
    title: "Angular — Boas práticas para 2024",
    url: "https://medium.com/@thaleshenriquesillva/angular-boas-pr%C3%A1ticas-para-2024-99a1e2f24db3",
    lang: "pt-BR",
    topics: ["Angular", "Best practices"],
    verified: true,
  },
  {
    title: "Angular 17 — Novidades",
    url: "https://medium.com/@thaleshenriquesillva/angular-17-novidades-b7ec956c96d7",
    lang: "pt-BR",
    topics: ["Angular", "Release notes"],
    verified: true,
  },
];

/** Topics the author writes about — shown only as a placeholder in preview. */
export const writingTopics = [
  "Modern Angular",
  "Micro-frontends",
  "Frontend architecture",
  "Performance",
  "Engineering practices",
];
