"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { house } from "../data/scents";

const links = [
  { href: "/collection", text: "Collection" },
  { href: "/notes", text: "Notes" },
  { href: "/consult", text: "Consult" },
];

function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[110rem] items-center justify-between gap-4 px-4 py-3 sm:px-10 sm:py-4"
      >
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className="flex shrink-0 items-baseline gap-3 whitespace-nowrap py-1">
          <span className="display text-[1.05rem] tracking-tight text-smoke sm:text-[1.35rem]">{house.wordmark}</span>
          <span className="label hidden text-haze md:inline">concept</span>
        </Link>
        <div className="flex items-center gap-3 font-mono text-[0.62rem] tracking-[0.14em] text-haze uppercase sm:gap-9 sm:text-[0.7rem] sm:tracking-[0.26em]">
          {links.map((link) => {
            const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`py-2 hover:text-gold ${current ? "text-gold" : ""} ${link.href === "/consult" && !current ? "text-smoke" : ""}`}
              >
                {link.text}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
