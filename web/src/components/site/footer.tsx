import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { navLinks, site } from "@/lib/site";

const heading = "text-xs font-medium uppercase tracking-[0.2em] text-gold";

export function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="flex items-center gap-4">
          <Logo showWordmark={false} className="text-gold" />
          <div>
            <div className="font-display text-lg uppercase tracking-[0.25em] text-cream">NAKSHATRA</div>
            <div className="font-serif italic text-cream/70">Wellness Retreat</div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className={heading}>Visit</h3>
            <address className="mt-4 space-y-1 text-sm not-italic">
              {site.address.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </address>
          </div>
          <div>
            <h3 className={heading}>Reservations</h3>
            <div className="mt-4 space-y-1 text-sm">
              <a href={`mailto:${site.email}`} className="block hover:text-cream">
                {site.email}
              </a>
              <div>{site.phone}</div>
            </div>
          </div>
          <div>
            <h3 className={heading}>Follow</h3>
            <ul className="mt-4 space-y-1 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="hover:text-cream">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={heading}>Explore</h3>
            <ul className="mt-4 space-y-1 text-sm">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/60 sm:flex-row sm:justify-between">
          <span>© 2027 Nakshatra Wellness Retreat</span>
          <span>Powered by STORIES</span>
        </div>
      </div>
    </footer>
  );
}
