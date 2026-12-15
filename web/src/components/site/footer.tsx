import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { navLinks, site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

const heading = "text-[11px] font-medium uppercase tracking-[0.3em] text-gold";

export function Footer() {
  return (
    <footer className="bg-kaala text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div>
          <Logo variant="light" />
          <p className="mt-4 font-serif italic text-white/70">{site.tagline}</p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className={heading}>Visit</h3>
            <address className="mt-4 text-sm not-italic">{site.location}</address>
          </div>
          <div>
            <h3 className={heading}>Bookings</h3>
            <div className="mt-4 space-y-1 text-sm">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block hover:text-white">
                {site.phone}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
                WhatsApp us
              </a>
            </div>
          </div>
          <div>
            <h3 className={heading}>Follow</h3>
            <ul className="mt-4 space-y-1 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="hover:text-white">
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
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/12 pt-6 text-xs text-white/60 sm:flex-row sm:justify-between">
          <span>© 2027 Aaroha</span>
          <span>Stories &amp; Xodeep</span>
        </div>
      </div>
    </footer>
  );
}
