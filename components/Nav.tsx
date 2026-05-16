"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/cn";

const links = [
  { label: "About", href: "#about" },
  { label: "Practice", href: "#practice" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-colors duration-500",
        scrolled
          ? "bg-ink/70 backdrop-blur-xl border-b border-bone/5"
          : "bg-transparent"
      )}
    >
      <Container className="flex items-center justify-between py-5 relative">
        <a
          href="#top"
          className="font-display italic text-xl md:text-2xl tracking-tight text-bone whitespace-nowrap"
        >
          Njoroge Kiriro <span className="text-jade">Advocates</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.25em] text-bone-dim">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-jade transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex items-center text-[11px] uppercase tracking-[0.25em] text-jade border-b border-jade/40 pb-0.5 hover:text-jade-light hover:border-jade-light transition-colors"
          >
            Book consultation
          </a>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="text-bone text-2xl leading-none select-none px-2"
          >
            {open ? "✕" : "≡"}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute right-6 left-6 top-full mt-2 bg-ash border border-ash-line py-4 px-6 flex flex-col gap-3"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-bone-dim text-sm hover:text-jade"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="text-jade text-sm mt-1 pt-3 border-t border-bone/10"
            >
              Book consultation
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
