import type { Metadata } from "next";
import Link from "next/link";
import Hero from "./_components/Hero";
import { house, scents } from "./data/scents";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Fragrance as a closed room",
  description:
    "Verre Noir is a fragrance concept: six compositions, one 3D flacon and a slow opening. A design concept, not a perfume house.",
  path: "/",
});

function Home() {
  const sentence = "A scent should behave like a room you walk into and then cannot quite leave.";

  return (
    <>
      <Hero />

      <section id="statement" className="room border-t border-line px-5 py-32 sm:px-10 sm:py-40">
        <div className="mx-auto max-w-[110rem]">
          <p className="label text-gold">The idea</p>
          <h2 className="mt-8 max-w-5xl display text-[clamp(2rem,5vw,4.4rem)] text-smoke">
            {sentence.split(" ").map((word, index) => (
              <span key={index} className="statement-word inline-block">
                {word}&nbsp;
              </span>
            ))}
          </h2>
          <div className="mt-16 grid gap-10 md:grid-cols-[1fr_1fr]">
            <p className="body-copy max-w-lg">{house.statement}</p>
            <div className="md:justify-self-end">
              <Link href="/collection" className="group inline-flex items-baseline gap-4 border-b border-line pb-3 label text-smoke hover:text-gold">
                See the six
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-[110rem]">
          <p className="label text-haze">Three of six</p>
          <ul className="mt-10">
            {scents.slice(0, 3).map((scent, index) => (
              <li key={scent.slug} className="border-t border-line">
                <Link href={`/scent/${scent.slug}`} className="group grid items-baseline gap-3 py-8 sm:grid-cols-[4rem_1fr_10rem_6rem] sm:gap-6">
                  <span className="label text-haze">0{index + 1}</span>
                  <span className="display text-[clamp(1.8rem,4vw,3.2rem)] text-smoke group-hover:text-gold">{scent.name}</span>
                  <span className="label text-haze">{scent.family}</span>
                  <span className="label text-haze sm:text-right">{scent.volume}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default Home;
