import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Nav } from "@/components/site/nav";
import { ContactForm } from "@/components/site/contact-form";
import { FinalCta } from "@/components/site/final-cta";
import { Footer } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Plan your stay at Nakshatra in Muddenahalli, Nandi Hills. Message us on WhatsApp or email and we reply within one working day.",
  alternates: { canonical: "./" },
};

const steps = [
  { n: "01", title: "Send your enquiry", text: "Tell us when you would like to come and who is coming with you. A few lines is plenty." },
  { n: "02", title: "We confirm availability & rates", text: "We reply within one working day with open dates, rates and anything you might want to know." },
  { n: "03", title: "Arrive and unwind", text: "Come up the hill at your own pace. The rooms are ready, the kettle is warm, and nothing is hurried." },
];

const whatsapp = site.socials.find((s) => s.label === "WhatsApp");

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-paper pb-16 pt-36">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-clay">
              <span className="h-px w-6 bg-gold" />
              Get in touch
            </div>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl">
              Let&apos;s plan your stay.
            </h1>
          </div>
        </section>

        <section className="bg-paper pb-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className="font-display text-3xl tracking-tight text-ink md:text-4xl">
                We&apos;d love to hear from you.
              </h2>
              <ul className="mt-8 space-y-6">
                <li className="flex gap-4">
                  <Mail className="mt-1 size-5 shrink-0 text-clay" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">Reservations</div>
                    <a href={`mailto:${site.email}`} className="text-ink hover:text-clay">{site.email}</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-1 size-5 shrink-0 text-clay" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">Phone</div>
                    <span className="text-ink">{site.phone}</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-clay" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">Address</div>
                    {site.address.map((l) => (
                      <div key={l} className="text-ink">{l}</div>
                    ))}
                  </div>
                </li>
                {whatsapp && (
                  <li className="flex gap-4">
                    <MessageCircle className="mt-1 size-5 shrink-0 text-clay" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">WhatsApp</div>
                      <a href={whatsapp.href} className="text-ink hover:text-clay">Message us on WhatsApp</a>
                    </div>
                  </li>
                )}
              </ul>
              <p className="mt-8 font-serif text-xl italic text-ink-soft">Replies within one working day.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-[20px] bg-cream p-6 md:p-10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-cream py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <h2 className="font-display text-3xl tracking-tight text-ink md:text-4xl">How it works</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.1}>
                  <li className="list-none">
                    <div className="font-display text-4xl text-gold">{s.n}</div>
                    <h3 className="mt-3 font-display text-xl text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <div className="bg-paper pt-24">
          <FinalCta />
        </div>
      </main>
      <Footer />
    </>
  );
}
