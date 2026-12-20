import type { Metadata } from "next";
import Link from "next/link";
import { scents } from "../data/scents";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Collection",
  description: "Six compositions from the Verre Noir concept: leather, iris, salt, amber, wet wood and tuberose.",
  path: "/collection",
});

function Collection() {
  return (
    <section className="room min-h-screen px-5 pt-32 pb-28 sm:px-10 sm:pt-40">
      <div className="mx-auto max-w-[110rem]">
        <p className="label text-gold">The collection</p>
        <h1 className="mt-6 display text-[clamp(3rem,11vw,9rem)] text-smoke">
          Six <span className="italic text-gold">rooms</span>
        </h1>
        <p className="body-copy mt-8 max-w-xl">
          Each scent is a room with one door. Prices are invented for this concept and nothing can be ordered.
        </p>

        <ul className="mt-20">
          {scents.map((scent, index) => (
            <li key={scent.slug} className="border-t border-line last:border-b">
              <Link href={`/scent/${scent.slug}`} className="group grid gap-4 py-10 md:grid-cols-[4rem_1.1fr_1.4fr_8rem_5rem] md:items-baseline md:gap-8">
                <span className="label text-haze">0{index + 1}</span>
                <span className="flex items-center gap-4">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: scent.tint }} />
                  <span className="display text-[clamp(1.9rem,4vw,3rem)] text-smoke group-hover:text-gold">{scent.name}</span>
                </span>
                <span className="body-copy text-sm">{scent.line}</span>
                <span className="label text-haze">{scent.family}</span>
                <span className="label text-haze md:text-right">{formatPrice(scent.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Collection;
