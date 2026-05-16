import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-bone/10 py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-4">
            <a
              href="#top"
              className="font-display italic text-3xl tracking-tight text-bone"
            >
              Njoroge Kiriro <span className="text-jade">Advocates</span>
            </a>
            <p className="text-bone-dim text-sm max-w-sm leading-relaxed">
              Boutique intellectual property counsel based in Nairobi, advising rights-holders across Kenya and the wider region.
            </p>
          </div>
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.3em] text-bone-dim">
              Sections
            </span>
            <a
              href="#about"
              className="text-bone hover:text-jade text-sm transition-colors"
            >
              About
            </a>
            <a
              href="#practice"
              className="text-bone hover:text-jade text-sm transition-colors"
            >
              Practice areas
            </a>
            <a
              href="#faqs"
              className="text-bone hover:text-jade text-sm transition-colors"
            >
              FAQs
            </a>
            <a
              href="#contact"
              className="text-bone hover:text-jade text-sm transition-colors"
            >
              Contact
            </a>
          </div>
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.3em] text-bone-dim">
              Office
            </span>
            <p className="text-bone text-sm">Riverside Drive, Suite 14B</p>
            <p className="text-bone text-sm">Nairobi, Kenya</p>
            <p className="text-bone-dim text-sm mt-2">+254 7XX XXX XXX</p>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-bone/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-bone-dim/70 text-xs tracking-wide">
            © {year} Njoroge Kiriro Advocates. Regulated by the Law Society of Kenya.
          </p>
          <p className="text-bone-dim/70 text-xs max-w-md">
            The information on this site is general and not legal advice. Submitting an enquiry does not create a lawyer-client relationship.
          </p>
        </div>
      </Container>
    </footer>
  );
}
