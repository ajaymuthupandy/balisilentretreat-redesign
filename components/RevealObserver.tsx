"use client";
import { useEffect } from "react";

/** Adds .is-in to every [data-reveal] element once it scrolls into view. */
export default function RevealObserver() {
  useEffect(() => {
    const pending = new Set(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const show = (el: Element) => {
      el.classList.add("is-in");
      pending.delete(el as HTMLElement);
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(e.target)),
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    pending.forEach((el) => observer.observe(el));

    // Safety net for fast scrolls, anchor jumps and the very foot of the page: anything that is
    // in view or already scrolled past is shown, so no block is ever left invisible.
    const sweep = () => {
      pending.forEach((el) => el.getBoundingClientRect().top < window.innerHeight && show(el));
      if (pending.size === 0) window.removeEventListener("scroll", onScroll);
    };
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    sweep();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
