"use client";
import { useEffect } from "react";

/** Publishes the footer's height as --footer-h, so the booking section and footer can share the last screen. */
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.getElementById("footer");
    if (!footer) return;
    const root = document.documentElement;
    const set = () => root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    set();
    const observer = new ResizeObserver(set);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  return null;
}
