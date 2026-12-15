import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/faq";
import { whatsappLink } from "@/lib/whatsapp";

export function Faq() {
  return (
    <section id="faq" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 md:px-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader eyebrow="Good to know" title="Questions, answered" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-olive/70">
              Something we haven&apos;t covered? Message us on{" "}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-olive underline decoration-gold underline-offset-4 hover:text-gold"
              >
                WhatsApp
              </a>{" "}
              and we&apos;ll plan it with you.
            </p>
          </Reveal>
        </div>
        <Reveal>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`faq-${i}`}
                className="rounded-[16px] border border-line bg-white px-6 last:border-b"
              >
                <AccordionTrigger className="text-left font-display text-base text-olive hover:text-gold hover:no-underline md:text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-olive/70">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
