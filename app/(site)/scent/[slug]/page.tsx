import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FlaconCanvas from "../../_components/FlaconCanvas";
import { getScent, scents } from "../../data/scents";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return scents.map((scent) => ({ slug: scent.slug }));
}

/** Only the six known compositions exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const scent = getScent(slug);
  if (!scent) return { title: "Not found" };
  return pageMetadata({
    title: scent.name,
    description: `${scent.line} ${scent.family} — a Verre Noir concept composition.`,
    path: `/scent/${scent.slug}`,
  });
}

async function ScentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const scent = getScent(slug);
  if (!scent) notFound();

  const index = scents.findIndex((candidate) => candidate.slug === scent.slug);
  const previous = scents[(index - 1 + scents.length) % scents.length];
  const next = scents[(index + 1) % scents.length];

  const layers: [string, string[]][] = [
    ["Top", scent.notes.top],
    ["Heart", scent.notes.heart],
    ["Base", scent.notes.base],
  ];

  return (
    <article className="room min-h-screen px-5 pt-28 pb-28 sm:px-10 sm:pt-36">
      <div className="mx-auto max-w-[110rem]">
        <Link href="/collection" className="label text-haze hover:text-gold">
          ← Collection
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative h-[58vh] min-h-[380px] overflow-hidden border border-line">
            <FlaconCanvas tint={scent.tint} spin />
          </div>

          <div>
            <p className="label text-gold">{scent.family}</p>
            <h1 className="mt-5 display text-[clamp(2.8rem,7vw,6rem)] text-smoke">{scent.name}</h1>
            <p className="body-copy mt-6 max-w-md text-lg text-smoke/80">{scent.line}</p>
            <p className="body-copy mt-8 max-w-md">{scent.idea}</p>

            <dl className="mt-12">
              {layers.map(([label, notes]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-t border-line py-4">
                  <dt className="label text-haze">{label}</dt>
                  <dd className="text-right text-sm text-smoke">{notes.join(" · ")}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 border-t border-line py-4">
                <dt className="label text-haze">Volume</dt>
                <dd className="text-sm text-smoke">{scent.volume}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-y border-line py-4">
                <dt className="label text-haze">Illustrative price</dt>
                <dd className="text-sm text-smoke">{formatPrice(scent.price)}</dd>
              </div>
            </dl>

            <Link href="/consult" className="mt-10 inline-flex items-center gap-4 border border-gold px-8 py-4 label text-gold hover:bg-gold hover:text-ink">
              Find your scent
            </Link>
            <p className="mt-6 max-w-sm label text-haze">A design concept. Nothing is charged and nothing ships.</p>
          </div>
        </div>

        <nav aria-label="More compositions" className="mt-24 flex items-baseline justify-between gap-6 border-t border-line pt-8">
          <Link href={`/scent/${previous.slug}`} className="group py-2">
            <span className="label block text-haze">Previous</span>
            <span className="display mt-2 block text-[clamp(1.4rem,3vw,2.2rem)] text-smoke group-hover:text-gold">
              ← {previous.name}
            </span>
          </Link>
          <Link href={`/scent/${next.slug}`} className="group py-2 text-right">
            <span className="label block text-haze">Next</span>
            <span className="display mt-2 block text-[clamp(1.4rem,3vw,2.2rem)] text-smoke group-hover:text-gold">
              {next.name} →
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}

export default ScentPage;
