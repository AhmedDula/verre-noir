// Route-level loading state: page transitions keep the navbar and footer
// and show a quiet placeholder instead of a blank screen while the next
// route streams in.
export default function SiteLoading() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading page"
      className="room flex min-h-screen flex-col justify-between px-5 pt-32 pb-10 sm:px-10 sm:pt-40"
    >
      <p className="label text-haze">Verre Noir — a design concept</p>
      <div>
        <p className="label text-gold">Loading</p>
        <h1 className="mt-6 display text-[clamp(3rem,10vw,8rem)] text-smoke">
          Pouring
          <br />
          <span className="italic text-gold">the glass…</span>
        </h1>
        <div className="mt-10 h-px w-40 animate-pulse bg-gold/60" aria-hidden="true" />
      </div>
      <p className="label text-haze">No payment. Nothing ships.</p>
    </section>
  );
}
