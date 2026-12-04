import Hero from "@/components/hero";
import Issue from "@/components/issue";
import Effect from "@/components/effect";
import Evidence from "@/components/evidence";
import Difference from "@/components/difference";

export default function Home() {
  return (
    <main className="bg-[#161822] text-white">
      <section id="home" className="snap-center">
        <Hero />
      </section>
      <section id="issue" className="snap-center snap-always">
        <Issue />
      </section>
      <section id="effects" className=" snap-center snap-always">
        <Effect />
      </section>
      <section id="evidence" className="snap-center snap-always">
        <Evidence />
      </section>
      <section id="difference" className=" snap-center snap-always">
        <Difference />
      </section>
    </main>
  );
}
