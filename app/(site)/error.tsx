"use client";

import { useEffect } from "react";
import Link from "next/link";

// Route-level error boundary: a failed render keeps the navbar and footer
// and offers a retry instead of dropping to Next's default error screen.
export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="room flex min-h-screen flex-col justify-between px-5 pt-32 pb-10 sm:px-10 sm:pt-40">
      <p className="label text-haze">Verre Noir — a design concept</p>
      <div>
        <p className="label text-gold">Error</p>
        <h1 className="mt-6 display text-[clamp(3rem,10vw,8rem)] text-smoke">
          The room
          <br />
          <span className="italic text-gold">went dark.</span>
        </h1>
        <p className="body-copy mt-8 max-w-md">
          Something failed while rendering this page. Try again, or head back to the collection —
          nothing was charged; nothing ships.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <button type="button" onClick={reset} className="label cursor-pointer text-gold hover:underline">
            Try again →
          </button>
          <Link href="/collection" className="label text-haze hover:text-gold">
            See the six
          </Link>
        </div>
      </div>
      <p className="label text-haze">No payment. Nothing ships.</p>
    </section>
  );
}
