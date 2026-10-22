import { ArrowUpRight, CalendarCheck, Car, Mail, MessageCircle } from "lucide-react";
import { CONTACT, IMAGES } from "@/lib/content";
import { EmailText, WhatsAppIcon } from "./icons";

const STEPS = [
  { Icon: MessageCircle, title: "Message the team", text: "WhatsApp or email with your dates and the room you would like." },
  { Icon: CalendarCheck, title: "Room & DayPass confirmed", text: "If a room is full, the team combines rooms across your nights." },
  { Icon: Car, title: "Transport arranged", text: "Our Transport Coordinator emails you within 24 hours of booking." },
];

export default function Book() {
  return (
    <section id="book" aria-labelledby="book-title">
      <div className="wrap section lg:justify-center lg:py-[clamp(1rem,3svh,2rem)]">
        {/* The photo carries its own "Beyond the chaos" lettering. On wide screens it takes the spare
            height, up to its natural size, and is only ever trimmed top and bottom, so the words stay whole. */}
        <picture
          className="book-photo frame block aspect-[1030/515] md:aspect-[1500/630]"
          data-reveal
        >
          <source media="(max-width: 767px)" srcSet={IMAGES.beyondChaosMobile} />
          <img
            src={IMAGES.beyondChaos}
            alt="Beyond the chaos: aerial view of Bali Silent Retreat among the rice fields"
            width={1500}
            height={630}
            loading="lazy"
          />
        </picture>

        <div className="grid-12 mt-[var(--head-gap)] md:items-center lg:mt-[clamp(.75rem,2svh,1.25rem)]">
          <div className="md:col-span-6 lg:col-span-7" data-reveal>
            <h2 id="book-title" className="display-l">
              Your stillness <br className="max-lg:hidden" />
              <span className="text-olive">is waiting</span>
            </h2>
            <p className="lede mt-[var(--stack)] lg:mt-2">
              Message the bookings team for rates and availability. If your preferred room is taken, they will find a way.
            </p>
          </div>

          <div className="md:col-span-6 lg:col-span-5" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <ul className="grid gap-3">
              <li>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${CONTACT.phoneDisplay}`} className="clay clay-lift group flex items-center gap-4 p-3 pr-5">
                  <span className="clay-icon is-sm !bg-[#dcf5e4] !text-[#1f9e4f]" aria-hidden>
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-[1.1875rem] leading-tight text-ink transition-colors group-hover:text-olive">{CONTACT.phoneDisplay}</span>
                  <ArrowUpRight size={20} strokeWidth={1.5} className="shrink-0 text-body transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} aria-label={`Email ${CONTACT.email}`} className="clay clay-lift group flex items-center gap-4 p-3 pr-5">
                  <span className="clay-icon is-sm" aria-hidden>
                    <Mail size={18} strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0 flex-1 text-[clamp(1rem,4.2vw,1.1875rem)] leading-tight text-ink transition-colors group-hover:text-olive">
                    <EmailText />
                  </span>
                  <ArrowUpRight size={20} strokeWidth={1.5} className="shrink-0 text-body transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* How booking works, in three steps, with the main call to action at the end of the row */}
        <ol className="mt-[var(--head-gap)] grid gap-3 lg:mt-[clamp(.75rem,2svh,1.25rem)] md:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] lg:items-stretch [@media(max-height:760px)]:lg:gap-2" data-reveal style={{ ["--d" as string]: "160ms" }}>
          {STEPS.map(({ Icon, title, text }, i) => (
            <li key={title} className="clay-pressed flex items-start gap-3.5 p-4 lg:p-3.5">
              <span className="clay-icon is-sm" aria-hidden>
                <Icon size={17} strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-bold leading-snug text-ink">
                  <span className="text-lotus-dark">{i + 1}.</span> {title}
                </p>
                <p className="small mt-1 text-body">{text}</p>
              </div>
            </li>
          ))}
          <li className="flex items-center md:col-span-2 lg:col-span-1">
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-lotus w-full max-sm:whitespace-normal lg:px-7">
              <WhatsAppIcon className="size-5" /> Message the bookings team
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}
