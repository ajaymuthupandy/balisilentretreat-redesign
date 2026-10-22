import { ArrowUp, Mail, MapPin } from "lucide-react";
import { CONTACT, NAV } from "@/lib/content";
import { EmailText, FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "./icons";

const SOCIAL = [
  { href: CONTACT.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: CONTACT.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: CONTACT.social.youtube, label: "YouTube", Icon: YoutubeIcon },
];

const PUFF = "shadow-[inset_0_2px_4px_rgb(255_255_255/.2),inset_0_-4px_8px_-2px_rgb(0_0_0/.25)]";

// A compact footer: brand and menu on one line, contact and social on the next, then the legal strip
export default function Footer() {
  return (
    <footer id="footer" className="mx-[var(--shell)] mb-[var(--panel-gap)] overflow-hidden rounded-[var(--r-panel)] bg-olive text-ivory shadow-[var(--clay-fill)]">
      <div className="wrap py-6 md:py-7 lg:py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <a href="#top" className="shrink-0 leading-tight" aria-label="Bali Silent Retreat, back to top">
            <span className="block text-[1.375rem] text-ivory">Bali Silent Retreat</span>
            <span className="block text-[.9375rem] italic text-ivory/75">For meditation and wellness</span>
          </a>

          {/* Same size as the header menu */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[length:var(--nav-size)] leading-8 lg:gap-x-6">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="inline-flex items-center text-ivory/85 transition-colors pointer-coarse:min-h-11 hover:text-ivory hover:underline hover:decoration-gold hover:underline-offset-4">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-5 flex flex-col gap-4 border-t border-ivory/15 pt-5 lg:mt-4 lg:pt-4 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-col gap-x-6 gap-y-1.5 text-[.9375rem] text-ivory/85 md:flex-row md:flex-wrap">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-ivory pointer-coarse:min-h-11">
                <Mail size={15} strokeWidth={1.5} className="shrink-0 text-beige" aria-hidden /> <EmailText />
              </a>
            </li>
            <li>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-ivory pointer-coarse:min-h-11">
                <WhatsAppIcon className="size-[15px] shrink-0 text-beige" /> {CONTACT.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin size={15} strokeWidth={1.5} className="shrink-0 text-beige" aria-hidden /> {CONTACT.address}
            </li>
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            {SOCIAL.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`grid size-10 place-items-center rounded-full pointer-coarse:size-11 bg-ivory/12 text-ivory ${PUFF} transition-[background-color,color,transform] hover:-translate-y-0.5 hover:bg-ivory hover:text-olive`}
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-olive-deep">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5 lg:py-1.5">
          <p className="small text-ivory/75">© {new Date().getFullYear()} Muspa Metapa · Bali Silent Retreat Sanctuary for Prayer and Meditation</p>
          <a href="#top" className="small inline-flex min-h-9 items-center gap-2 text-ivory/85 pointer-coarse:min-h-11 transition-colors hover:text-ivory">
            Back to top <ArrowUp size={14} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
