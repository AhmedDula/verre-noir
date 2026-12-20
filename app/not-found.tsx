import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not found",
  description: "This room does not exist in the Verre Noir concept.",
};

export default function NotFound() {
  return (
    <section className="room flex min-h-screen flex-col justify-between px-5 pt-16 pb-10 sm:px-10">
      <p className="label text-haze">Verre Noir — a design concept</p>
      <div>
        <p className="label text-gold">404</p>
        <h1 className="mt-6 display text-[clamp(3rem,10vw,8rem)] text-smoke">
          This room
          <br />
          <span className="italic text-gold">does not exist.</span>
        </h1>
        <p className="body-copy mt-8 max-w-md">
          The composition you are looking for is not one of the six. Nothing was charged; nothing ships.
        </p>
        <div className="mt-10 flex flex-wrap gap-8">
          <Link href="/collection" className="label text-gold hover:underline">
            See the six →
          </Link>
          <Link href="/" className="label text-haze hover:text-gold">
            Back to the flacon
          </Link>
        </div>
      </div>
      <p className="label text-haze">No payment. Nothing ships.</p>
    </section>
  );
}
