import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/faq";

export function Faq() {
  return (
    <section id="faq" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <SectionHeader eyebrow="Good to know" title="Questions, answered" align="center" />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="font-display text-base uppercase tracking-[0.04em] text-olive hover:text-gold md:text-lg">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-olive/75">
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
