"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/faqs";

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-bone/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full py-6 flex items-start justify-between gap-6 text-left"
      >
        <span className="font-display italic text-bone text-2xl md:text-3xl leading-snug">
          {q}
        </span>
        <motion.span
          aria-hidden
          className="text-jade text-2xl mt-1 shrink-0 leading-none"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-bone-dim text-base leading-relaxed max-w-prose">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function FAQs() {
  return (
    <section
      id="faqs"
      className="border-t border-bone/5 py-24 md:py-32 lg:py-40"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <Reveal className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-[11px] uppercase tracking-[0.3em] text-jade">
              03 · FAQs
            </span>
            <h2 className="font-display text-bone text-5xl md:text-6xl leading-[1.0]">
              Common <span className="italic">questions.</span>
            </h2>
            <p className="text-bone-dim text-base md:text-lg leading-relaxed">
              Practical answers about how the firm works. If yours isn&apos;t here, a short consultation is the fastest way to a useful answer.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-7">
            <ul className="border-t border-bone/10">
              {faqs.map((f) => (
                <Item key={f.question} q={f.question} a={f.answer} />
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
