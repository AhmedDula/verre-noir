"use client";

import { useState } from "react";
import Link from "next/link";
import { consult, type ConsultResult } from "../actions/consult";
import { families } from "../data/scents";

function ConsultForm() {
  const [result, setResult] = useState<ConsultResult | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPending(true);
    try {
      setResult(await consult(formData));
    } catch {
      setResult({
        success: false,
        message: "The consult could not be read just now. Check your connection and try again.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} onChange={() => setResult(null)} aria-busy={pending} className="mt-14 max-w-xl">
      <label className="block border-b border-line pb-5">
        <span className="label text-haze">The family you reach for</span>
        <select
          name="family"
          defaultValue="Woody"
          className="mt-3 w-full border-b border-line bg-transparent py-3 text-lg text-smoke focus:border-gold"
        >
          {families.map((family) => (
            <option key={family} value={family} className="bg-ink">
              {family}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="border-b border-line py-6">
        <legend className="label text-haze">How it should sit</legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {[
            ["light", "Close to skin"],
            ["balanced", "A full room"],
            ["deep", "Deep and dark"],
          ].map(([value, text]) => (
            <label
              key={value}
              className="cursor-pointer border border-line px-4 py-2.5 text-sm text-smoke/80 has-checked:border-gold has-checked:text-gold has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-gold has-focus-visible:outline-offset-2"
            >
              <input type="radio" name="weight" value={value} defaultChecked={value === "balanced"} className="sr-only" />
              {text}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block border-b border-line py-6">
        <span className="label text-haze">The room you wear it in</span>
        <select
          name="room"
          defaultValue="cold"
          className="mt-3 w-full border-b border-line bg-transparent py-3 text-lg text-smoke focus:border-gold"
        >
          <option value="cold" className="bg-ink">
            Cold, open air
          </option>
          <option value="warm" className="bg-ink">
            Warm, low light
          </option>
        </select>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-10 border border-gold px-8 py-4 label text-gold hover:bg-gold hover:text-ink disabled:opacity-50"
      >
        {pending ? "Reading…" : "Find my scent"}
      </button>

      <div aria-live="polite">
        {result && (
          <div className="mt-10 border-t border-line pt-6">
            <p className="body-copy text-smoke/85">{result.message}</p>
            {result.slug && (
              <Link href={`/scent/${result.slug}`} className="mt-4 inline-block py-1 label text-gold hover:underline">
                Read {result.name} →
              </Link>
            )}
          </div>
        )}
      </div>
    </form>
  );
}

export default ConsultForm;
