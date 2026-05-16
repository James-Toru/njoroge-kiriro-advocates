import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HeroWordMorph } from "@/components/HeroWordMorph";

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="block w-12 h-px bg-jade" />
                <span className="text-[11px] uppercase tracking-[0.3em] text-jade-light">
                  IP Counsel · Nairobi
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-display text-bone text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-tight">
                Protect your <HeroWordMorph />
                <span className="block text-bone">— with counsel that</span>
                <span className="italic">moves at your speed.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="max-w-xl text-bone-dim text-base md:text-lg leading-relaxed">
                Njoroge Kiriro Advocates is a boutique intellectual property firm advising creators, founders, and rights-holders across Kenya and the wider region. From KIPI filings to enforcement actions, we steward the assets that move your business forward.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href="#contact" variant="primary">
                  Book a consultation
                </Button>
                <Button href="#practice" variant="ghost">
                  Our practice areas
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <p className="text-xs text-bone-dim/70 tracking-wide">
                Regulated by the Law Society of Kenya
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5" delay={0.2} y={40}>
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80"
                alt="Editorial photograph evoking the firm's legal tradition"
                fill
                priority
                className="object-cover grayscale-[40%] contrast-[1.05]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent pointer-events-none" />
              <span className="absolute top-0 left-0 w-10 h-px bg-jade" />
              <span className="absolute top-0 left-0 w-px h-10 bg-jade" />
              <span className="absolute bottom-0 right-0 w-10 h-px bg-jade" />
              <span className="absolute bottom-0 right-0 w-px h-10 bg-jade" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
