import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { practiceAreas } from "@/lib/practiceAreas";

export function PracticeAreas() {
  return (
    <section
      id="practice"
      className="border-t border-bone/5 py-24 md:py-32 lg:py-40"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 max-w-3xl">
            <span className="text-[11px] uppercase tracking-[0.3em] text-jade">
              02 · Practice Areas
            </span>
            <h2 className="font-display text-bone text-5xl md:text-6xl leading-[1.0]">
              What we <span className="italic">protect.</span>
            </h2>
            <p className="text-bone-dim text-base md:text-lg leading-relaxed">
              Four practices, one philosophy: rights move faster than registries. We get ahead — and stay there.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-px bg-bone/10">
          {practiceAreas.map((area, idx) => (
            <Reveal key={area.number} delay={idx * 0.08} className="bg-ink">
              <article
                data-cursor="grow"
                className="group relative bg-ink p-8 md:p-10 lg:p-12 flex flex-col gap-6 min-h-[380px] h-full transition-colors duration-500 hover:bg-ash"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display italic text-bone text-3xl md:text-4xl leading-tight transition-transform duration-500 group-hover:-translate-y-0.5">
                    {area.title}
                  </h3>
                  <span className="font-sans text-jade text-xs tracking-[0.3em] transition-transform duration-500 group-hover:-translate-y-1">
                    {area.number}
                  </span>
                </div>

                <p className="text-bone-dim text-base leading-relaxed max-w-md">
                  {area.tagline}
                </p>

                <ul className="mt-auto flex flex-col gap-2.5 pt-6 border-t border-bone/10">
                  {area.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-bone text-sm"
                    >
                      <span aria-hidden className="text-jade mt-0.5">
                        ▸
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <span className="absolute top-0 left-0 h-px bg-jade transition-[width] duration-500 w-8 group-hover:w-20" />
                <span className="absolute top-0 left-0 w-px bg-jade transition-[height] duration-500 h-8 group-hover:h-20" />
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
