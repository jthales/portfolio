import type { SiteDetail, SocialLink } from "./types";

/**
 * Personal details and site-wide copy.
 *
 * Anything with `verified: false` renders only in preview mode (with a
 * "to confirm" marker) and is stripped from production builds. Flip it to
 * `true` once the detail has been approved for publication.
 *
 * Never add a phone number here.
 */
export const site = {
  name: "Thales Silva",
  role: "Senior Software Engineer",
  headline: "Senior Software Engineer · Frontend Architecture & Enterprise Applications",
  description:
    "Senior Software Engineer with about ten years of experience building and modernizing enterprise applications for banking, financial services and mobility — including products for Itaú, Santander and Unidas. Frontend architecture, micro-frontends, Angular, React, Next.js and TypeScript.",

  hero: {
    statement:
      "I build and modernize the frontends of complex products — and the architecture that lets teams build them independently.",
    lede: "About ten years of experience across banking, financial services and mobility — including products for Itaú, Santander and Unidas. Mostly Angular, React and TypeScript, working across the stack with .NET, Java and Node.js when the problem calls for it.",
  },

  email: {
    value: "thaleshenrique38@live.com",
    verified: true,
  } satisfies SiteDetail,

  location: { value: "São Paulo, Brazil", verified: true } satisfies SiteDetail,

  availability: {
    value:
      "Open to senior frontend, software and full-stack engineering roles with international teams — remote or with relocation.",
    verified: true,
  } satisfies SiteDetail,

  links: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/thales-h-silva",
      verified: true,
    },
    { id: "github", label: "GitHub", href: "https://github.com/jthales", verified: true },
    {
      id: "medium",
      label: "Medium",
      href: "https://medium.com/@thaleshenriquesillva",
      verified: true,
    },
  ] satisfies readonly SocialLink[],

  /** "At a glance" facts shown in the hero. */
  glance: [
    { label: "Experience", value: "~10 years", verified: true },
    {
      label: "Focus",
      value: "Frontend architecture · Enterprise applications",
      verified: true,
    },
    {
      label: "Domains",
      value: "Banking · Financial services · Mobility",
      verified: true,
    },
    {
      label: "Core stack",
      value: "Angular · React · Next.js · TypeScript · .NET · Java",
      verified: true,
    },
    {
      label: "Languages",
      value: "English (C1) · Portuguese (native)",
      verified: true,
    },
  ] satisfies readonly (SiteDetail & { label: string })[],
} as const;
