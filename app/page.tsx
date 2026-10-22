import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Programs from "@/components/Programs";
import Stay from "@/components/Stay";
import Food from "@/components/Food";
import CoWork from "@/components/CoWork";
import Reviews from "@/components/Reviews";
import Expect from "@/components/Expect";
import Location from "@/components/Location";
import Book from "@/components/Book";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import FooterHeight from "@/components/FooterHeight";

export default function Home() {
  return (
    <>
      <a href="#retreat" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="top">
        <Hero />
        <Intro />
        <Programs />
        <Stay />
        <Food />
        <CoWork />
        <Reviews />
        <Expect />
        <Location />
        <Book />
      </main>
      <Footer />
      <RevealObserver />
      <FooterHeight />
    </>
  );
}
