import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import Features from "./components/Features";
import {Testimonials, FAQ, Footer } from "./components/Sections";

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Outfit:wght@300;400;500&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        html, body { width:100%; min-height:100%; background:#fff; overflow-x:hidden; }
        img { max-width:100%; }
        button { cursor:pointer; }

        /* ── GLOBAL SECTION CENTERING ── */
        #faq {
          max-width: 860px;
          margin-left: auto;
          margin-right: auto;
        }

        /* ── SCROLL REVEAL ── */
        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <Navbar />
      <Hero />
      <Partners />
      <Features />
      <Testimonials />
      <FAQ />
      <Footer />

      {/* scroll reveal observer */}
      <ScrollReveal />
    </>
  );
}

function ScrollReveal() {
  React.useEffect(() => {
    const targets = document.querySelectorAll(
      "#features, #how, #pricing, #testimonials, #faq, .feat-card, .testi-card, .price-card, .step-card"
    );
    targets.forEach(el => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); } }),
      { threshold: 0.08 }
    );
    targets.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
