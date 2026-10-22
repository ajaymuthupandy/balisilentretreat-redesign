"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { CONTACT, NAV } from "@/lib/content";
import { LeafBranch } from "./Botanical";
import { LabyrinthMark } from "./Logo";

type Props = { open: boolean; onClose: () => void; active: string | null };

export default function MobileMenu({ open, onClose, active }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  // Set when a section link closes the menu: focus then follows the page, not the menu button,
  // because moving focus would cancel the smooth scroll to that section
  const followedLink = useRef(false);
  const followLink = () => {
    followedLink.current = true;
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // The panel only becomes focusable once its fade-in has started, so focus moves in on the next frame
    const trigger = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("button, a")?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>("button, a");
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      // Closed with the X or Escape: hand focus back to the menu button
      if (!followedLink.current) trigger?.focus({ preventScroll: true });
      followedLink.current = false;
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      className={`fixed inset-0 z-[60] flex flex-col overflow-hidden bg-olive text-ivory transition-[opacity,visibility] duration-300 xl:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <LeafBranch className="absolute -right-6 bottom-24 h-72 w-32 rotate-[-18deg] text-ivory opacity-15" flower />

      <div className="wrap relative flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <span className="flex items-center gap-2.5 text-xl">
          <LabyrinthMark className="size-9 shrink-0 rounded-full bg-ivory p-0.5" />
          Bali Silent Retreat
        </span>
        <button type="button" onClick={onClose} aria-label="Close menu" className="grid size-11 place-items-center rounded-full bg-ivory/12 shadow-[inset_0_2px_4px_rgb(255_255_255/.2),inset_0_-4px_8px_-2px_rgb(0_0_0/.25)]">
          <X size={20} aria-hidden />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrap relative flex flex-1 flex-col justify-center overflow-y-auto py-4">
        <ul>
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={followLink}
                aria-current={active === n.id ? "true" : undefined}
                className={`inline-block py-1.5 text-[clamp(1.5rem,6vw,1.875rem)] leading-tight transition-colors ${
                  active === n.id ? "text-gold" : "hover:text-beige"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="wrap relative flex shrink-0 flex-wrap items-center gap-3 pb-8 pt-2">
        <a href="#book" onClick={followLink} className="btn btn-lotus">Book your stay</a>
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-ivory/12 text-ivory shadow-[inset_0_2px_4px_rgb(255_255_255/.2),inset_0_-4px_8px_-2px_rgb(0_0_0/.25)] hover:bg-ivory hover:text-olive">
          WhatsApp
        </a>
      </div>
    </div>
  );
}
