import { Reveal } from "@/components/site/reveal";

const stats = [
  { value: "22,000", label: "Sq ft built & open" },
  { value: "50", label: "Guests seated in the hall" },
  { value: "3", label: "En-suite bedrooms" },
  { value: "180°", label: "Forest & sunset facing" },
];

export function Numbers() {
  return (
    <section id="numbers" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
            <h2 className="sr-only">The estate in numbers</h2>
            <p className="max-w-xl text-[15px] md:col-start-2 leading-relaxed text-olive/70 md:text-base">
              Half an acre at the southern edge of Bengaluru, above a deep forest valley. Built for the
              occasions families return to: celebrations, ceremonies, offsites and quiet weekends.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="flex min-h-[180px] flex-col justify-between rounded-[20px] bg-cream p-6">
                <dd className="font-display text-4xl font-normal text-olive md:text-[56px] md:leading-none">
                  {s.value}
                </dd>
                <div>
                  <div className="mb-4 h-px bg-line" />
                  <dt className="text-[13px] text-olive/60">{s.label}</dt>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
