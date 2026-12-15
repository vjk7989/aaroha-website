import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { navLinks, site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

const heading = "text-xs font-medium text-olive/60";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-cream text-olive/70">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 md:px-8 md:pt-20">
        <div>
          <Logo />
          <p className="mt-4 text-lg text-olive">{site.tagline}</p>
          <p className="mt-2 max-w-xs text-sm">A sanctuary above a forest valley for celebrations, ceremonies and stillness.</p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className={heading}>Explore</h3>
            <ul className="mt-4 space-y-1 text-sm">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-olive">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={heading}>Bookings</h3>
            <div className="mt-4 space-y-1 text-sm">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex min-h-11 items-center hover:text-olive">
                {site.phone}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-olive">
                WhatsApp us
              </a>
            </div>
          </div>
          <div>
            <h3 className={heading}>Follow</h3>
            <ul className="mt-4 space-y-1 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="inline-flex min-h-11 items-center hover:text-olive">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={heading}>Visit</h3>
            <address className="mt-4 text-sm not-italic">{site.location}</address>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-10 select-none overflow-hidden whitespace-nowrap text-center font-display text-[clamp(80px,18vw,280px)] leading-none text-gold/25"
        >
          AAROHA
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-6 pb-6 text-xs text-olive/60 sm:flex-row sm:justify-between">
          <span>© 2027 Aaroha</span>
          <span>Stories &amp; Xodeep</span>
        </div>
      </div>
    </footer>
  );
}
