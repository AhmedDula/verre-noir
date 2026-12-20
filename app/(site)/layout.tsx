import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";
import Smooth from "./_components/Smooth";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:border focus:border-gold focus:bg-ink focus:px-4 focus:py-2 focus:label focus:text-gold"
      >
        Skip to content
      </a>
      <Smooth />
      <Navbar />
      <main id="main" className="w-full overflow-hidden">
        {children}
      </main>
      <Footer />
    </>
  );
}
