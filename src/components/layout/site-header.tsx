import Link from "next/link";
import { site } from "@/content/site";
import { MobileNav } from "./mobile-nav";
import { NavLink, type NavItem } from "./nav-link";

export function SiteHeader({ items }: { items: NavItem[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="relative container-page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-md text-[0.95rem] font-semibold tracking-tight text-fg"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-[2px] bg-accent transition-transform group-hover:rotate-45"
          />
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink {...item} />
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="hidden h-9 items-center rounded-lg border border-line-strong px-3.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:bg-surface-2 md:inline-flex"
        >
          Get in touch
        </a>

        <MobileNav items={items} />
      </div>
    </header>
  );
}
