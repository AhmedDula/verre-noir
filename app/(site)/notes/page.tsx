import type { Metadata } from "next";
import Link from "next/link";
import { allNotes, noteFamilies } from "../data/scents";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Note index",
  description: "Every material used in the Verre Noir concept, grouped by family.",
  path: "/notes",
});

function Notes() {
  const familiesUsed = Object.entries(noteFamilies);
  const usedIn = new Map(allNotes().map((entry) => [entry.note, entry.scents]));
  const materialCount = usedIn.size;

  return (
    <section className="room min-h-screen px-5 pt-32 pb-28 sm:px-10 sm:pt-40">
      <div className="mx-auto max-w-[110rem]">
        <p className="label text-gold">The materials</p>
        <h1 className="mt-6 display text-[clamp(2.8rem,9vw,7rem)] text-smoke">
          Note <span className="italic text-gold">index</span>
        </h1>
        <p className="body-copy mt-8 max-w-xl">
          {familiesUsed.length} families, {materialCount} materials. Every one of them is a note in at least one
          composition, named beside it.
        </p>

        <div className="mt-20 grid gap-x-16 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {familiesUsed.map(([family, notes]) => (
            <div key={family} className="border-t border-line pt-6">
              <div className="flex items-baseline justify-between">
                <h2 className="display text-[1.8rem] text-smoke">{family}</h2>
                <span className="label text-haze">{String(notes.length).padStart(2, "0")}</span>
              </div>
              <ul className="mt-5 space-y-2">
                {notes.map((note) => (
                  <li key={note} className="flex items-baseline justify-between gap-4 text-sm text-smoke/75">
                    <span>{note}</span>
                    <span className="h-px flex-1 bg-line" />
                    <span className="text-right text-xs text-haze">{usedIn.get(note)?.join(" · ")}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Link href="/collection" className="mt-20 inline-block label text-gold hover:underline">
          See the six compositions →
        </Link>
      </div>
    </section>
  );
}

export default Notes;
