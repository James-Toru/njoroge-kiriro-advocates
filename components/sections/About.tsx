import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/StatCounter";

const stats = [
  { value: 17, suffix: "+", label: "Years in IP practice" },
  { value: 350, suffix: "+", label: "Marks registered & maintained" },
  { value: 12, suffix: "", label: "Jurisdictions across Africa" },
];

export function About() {
  return (
    <section
      id="about"
      className="border-t border-bone/5 py-24 md:py-32 lg:py-40"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <Reveal className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-[11px] uppercase tracking-[0.3em] text-jade">
              01 · About
            </span>
            <h2 className="font-display text-bone text-5xl md:text-6xl leading-[1.0]">
              Counsel built around <span className="italic">what you create.</span>
            </h2>
          </Reveal>

          <Reveal
            delay={0.15}
            className="lg:col-span-7 flex flex-col gap-6 text-bone-dim leading-relaxed text-base md:text-lg"
          >
            <p>
              Established as a focused IP practice, the firm works at the intersection of brand strategy and legal precision. Our partners have shaped trademark portfolios, defended patents at ARIPO, and prosecuted infringement matters before Kenya&apos;s Industrial Property Tribunal.
            </p>
            <p>
              We work small and senior. Every matter is led by a partner; every client speaks directly to the lawyer drafting their work. The result is counsel that is unhurried where it should be, urgent where it must be.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-3 border-t border-bone/10">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={
                  "flex flex-col gap-2 py-8 md:py-10 md:px-8 " +
                  (i === 0 ? "md:pl-0 " : "") +
                  (i === stats.length - 1 ? "md:pr-0 " : "") +
                  "border-b md:border-b-0 md:border-r border-bone/10 last:border-r-0 last:border-b-0"
                }
              >
                <span className="font-display text-bone italic text-5xl md:text-6xl leading-none">
                  <StatCounter value={s.value} suffix={s.suffix} />
                </span>
                <span className="text-bone-dim text-sm tracking-wide">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
