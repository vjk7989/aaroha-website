import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Nav } from "@/components/site/nav";
import { ContactForm } from "@/components/site/contact-form";
import { FinalCta } from "@/components/site/final-cta";
import { Footer } from "@/components/site/footer";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact & Bookings",
  description:
    "Plan an occasion at Aaroha in Anekal, Bengaluru. Message us on WhatsApp or call, and tell us the format, date and guest count. We confirm the details with you.",
  alternates: { canonical: "/contact/" },
};

const steps = [
  { n: "01", title: "Tell us your occasion", text: "Share the format, a date and roughly how many are coming. A few lines is plenty." },
  { n: "02", title: "Send it on WhatsApp", text: "The form opens WhatsApp with your details filled in, ready to send to the Aaroha team." },
  { n: "03", title: "We confirm & plan", text: "We confirm the date and work through the details with you, from food and decor to wellness." },
];

const labelClass = "text-xs font-medium text-olive/70";

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title="Begin your ascent."
          description="Plan your occasion at Aaroha, an event estate in Anekal, Bengaluru. Message us on WhatsApp or call, and we'll confirm the details."
        />

        <section className="bg-white pb-20 md:pb-28">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="font-display text-3xl font-normal leading-[1.05] tracking-[-0.01em] text-olive md:text-4xl">
                We&apos;d love to hear from you.
              </h2>
              <ul className="mt-8 space-y-3">
                <li className="flex gap-4 rounded-[20px] border border-line bg-cream p-5">
                  <MessageCircle className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <div className={labelClass}>WhatsApp</div>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-olive hover:text-gold-ink">
                      Message us on WhatsApp
                    </a>
                  </div>
                </li>
                <li className="flex gap-4 rounded-[20px] border border-line bg-cream p-5">
                  <Phone className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <div className={labelClass}>Call</div>
                    <a href="tel:+919742722000" className="text-olive hover:text-gold-ink">{site.phone}</a>
                  </div>
                </li>
                <li className="flex gap-4 rounded-[20px] border border-line bg-cream p-5">
                  <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <div className={labelClass}>Location</div>
                    <div className="text-olive">{site.location}</div>
                  </div>
                </li>
              </ul>
              <p className="mt-8 font-serif text-xl italic text-olive/75">{site.tagline}.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-[24px] border border-line bg-cream p-6 md:p-10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-cream py-20 md:py-28">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <h2 className="font-display text-3xl font-normal leading-[1.05] tracking-[-0.01em] text-olive md:text-4xl">Three steps to your date</h2>
            <ol className="mt-12 grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.1}>
                  <li className="list-none rounded-[20px] border border-line bg-white p-6 md:p-8">
                    <div className="font-display text-3xl text-gold-ink">{s.n}</div>
                    <h3 className="mt-3 font-display text-xl text-olive">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-olive/70">{s.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
