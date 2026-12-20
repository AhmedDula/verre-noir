import Link from "next/link";
import { house, scents } from "../data/scents";

function Footer() {
  return (
    <footer className="border-t border-line px-5 pt-16 pb-10 sm:px-10">
      <div className="mx-auto max-w-[110rem]">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="display text-[2rem] text-smoke">{house.wordmark}</p>
            <p className="body-copy mt-4 max-w-sm text-sm">{house.concept}</p>
          </div>
          <div>
            <h2 className="label text-haze">Scents</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {scents.map((scent) => (
                <li key={scent.slug}>
                  <Link href={`/scent/${scent.slug}`} className="inline-block py-1 text-smoke/80 hover:text-gold">
                    {scent.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label text-haze">The house</h2>
            <ul className="mt-4 space-y-2 text-sm text-smoke/80">
              <li>
                <Link href="/collection" className="inline-block py-1 hover:text-gold">
                  Collection
                </Link>
              </li>
              <li>
                <Link href="/notes" className="inline-block py-1 hover:text-gold">
                  Note index
                </Link>
              </li>
              <li>
                <Link href="/consult" className="inline-block py-1 hover:text-gold">
                  Find your scent
                </Link>
              </li>
            </ul>
            <p className="mt-8 label text-haze">{house.city}</p>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 label text-haze">
          <span>{house.wordmark} — a design concept, not a perfume house</span>
          <span>
            Built by{" "}
            <a href="https://ahmedadel.is-a.dev" className="text-smoke hover:text-gold">
              Ahmed Adel
            </a>{" "}
            — no payment, nothing ships
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
