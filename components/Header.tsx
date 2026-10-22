"use client";
import { useState } from "react";
import { Menu } from "lucide-react";
import { CONTACT, NAV } from "@/lib/content";
import Logo from "./Logo";
import { WhatsAppIcon } from "./icons";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import MobileMenu from "./MobileMenu";

const IDS = NAV.map((n) => n.id);

export default function Header() {
  const active = useScrollSpy(IDS);
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* A clay bar in the normal page flow: it scrolls away with the page, so it never sits on top of a section */}
      <header className="h-[var(--header-h)] px-[var(--shell)] pt-[var(--panel-gap)]">
        <div className="mx-auto flex h-full items-center justify-between gap-4 rounded-full bg-card pl-5 pr-2.5 shadow-[var(--clay)] md:pl-7 xl:grid xl:grid-cols-[auto_1fr_auto]">
          <a href="#top" aria-label="Bali Silent Retreat, back to top" className="flex min-h-11 shrink-0 items-center">
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden justify-self-center xl:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} className="nav-link">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-2.5">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat via WhatsApp"
              className="grid size-11 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_18px_-10px_rgb(20_120_60/.8),inset_0_2px_4px_rgb(255_255_255/.35),inset_0_-5px_8px_-2px_rgb(0_60_20/.3)] transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <a href="#book" className="btn btn-lotus btn-sm max-sm:hidden">
              Book your stay
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="clay-sm grid size-11 place-items-center rounded-full text-ink transition-colors hover:text-olive xl:hidden"
            >
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} active={active} />
    </>
  );
}
