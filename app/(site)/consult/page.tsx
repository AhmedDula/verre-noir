import type { Metadata } from "next";
import ConsultForm from "../_components/ConsultForm";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Find your scent",
  description: "Three questions, one composition from the Verre Noir concept.",
  path: "/consult",
});

function Consult() {
  return (
    <section className="room min-h-screen px-5 pt-32 pb-28 sm:px-10 sm:pt-40">
      <div className="mx-auto max-w-[110rem]">
        <p className="label text-gold">The consult</p>
        <h1 className="mt-6 display text-[clamp(2.8rem,9vw,7rem)] text-smoke">
          Find your <span className="italic text-gold">room</span>
        </h1>
        <p className="body-copy mt-8 max-w-xl">
          Three answers, one composition. The house reads the family you reach for, how close it should sit and the room
          you wear it in.
        </p>
        <ConsultForm />
      </div>
    </section>
  );
}

export default Consult;
