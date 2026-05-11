"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

// ── Design Tokens ─────────────────────────────────────────────────────────────
const t = {
  bg: "#121414",
  fg: "#e3e2e2",
  silver: "#a8a8a8",
  dim: "#3a3a3a",
  ghost: "#1e2020",
  border: "#1f2323",
  signal: "#3dffd0",
  pulse: "#5c7cff",
};

// ── Utility: Characters Reveal ────────────────────────────────────────────────
function Chars({ text, style, className }) {
  return (
    <span style={{ display: "inline", ...style }} className={className}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          data-char
          style={{
            display: "inline-block",
            whiteSpace: ch === " " ? "pre" : "normal",
          }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

// ── 1. Hero Section ───────────────────────────────────────────────────────────
const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-title span", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        ease: "expo.out",
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} style={{ background: t.bg, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ textAlign: 'center', zIndex: 2 }}>
        <h1 className="hero-title" style={{ color: t.fg, fontSize: 'clamp(3rem, 10vw, 8rem)', fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em' }}>
          <Chars text="STUDIO GRADE" />
        </h1>
        <p style={{ color: t.silver, fontSize: '1.2rem', marginTop: '20px', fontFamily: 'system-ui' }}>Elevating ideas into digital experiences.</p>
      </div>
      <div style={{ position: 'absolute', width: '500px', height: '500px', background: `radial-gradient(circle, ${t.pulse}15 0%, transparent 70%)`, filter: 'blur(60px)', top: '20%', left: '10%' }} />
    </section>
  );
};

// ── 2. Problem Section (Your Code) ───────────────────────────────────────────
const pains = [
  { no: "I", eyebrow: "The visibility trap", line1: "Everyone sees", line2: "your product.", line3: "Nobody remembers it." },
  { no: "II", eyebrow: "The competence illusion", line1: "Your team is", line2: "brilliant.", line3: "Your design says otherwise." },
  { no: "III", eyebrow: "The effort paradox", line1: "You worked", line2: "five years", line3: "to look like a template." },
];

function PainBlock({ item, isLast }) {
  const blockRef = useRef(null);
  const l1Ref = useRef(null);
  const l2Ref = useRef(null);
  const l3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = [
        ...l1Ref.current.querySelectorAll("[data-char]"),
        ...l2Ref.current.querySelectorAll("[data-char]"),
        ...l3Ref.current.querySelectorAll("[data-char]")
      ];
      gsap.fromTo(chars, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.01, ease: "power4.out",
          scrollTrigger: { trigger: blockRef.current, start: "top 80%" }
        }
      );
    }, blockRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={blockRef} style={{ padding: '100px 0', borderBottom: `1px solid ${t.border}`, position: 'relative' }}>
      <span style={{ position: 'absolute', right: 0, fontSize: '10rem', fontWeight: 800, color: t.ghost, zIndex: 0 }}>{item.no}</span>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{ color: t.signal, letterSpacing: '0.2em', fontSize: '12px', fontWeight: 600, marginBottom: '20px' }}>{item.eyebrow.toUpperCase()}</p>
        <div ref={l1Ref}><Chars text={item.line1} style={{ fontSize: '3rem', color: t.silver, display: 'block' }} /></div>
        <div ref={l2Ref}><Chars text={item.line2} style={{ fontSize: '5rem', color: t.fg, fontWeight: 800, display: 'block' }} /></div>
        <div ref={l3Ref}><Chars text={item.line3} style={{ fontSize: '2rem', color: t.silver, fontStyle: 'italic', display: 'block' }} /></div>
      </div>
    </div>
  );
}

// ── 3. Final CTA Section ──────────────────────────────────────────────────────
const CTA = () => {
  return (
    <section style={{ background: t.bg, padding: '180px 0', textAlign: 'center' }}>
      <h2 style={{ color: t.fg, fontSize: 'clamp(2rem, 6vw, 5rem)', fontWeight: 800, marginBottom: '40px' }}>
        READY TO STAND OUT?
      </h2>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{ padding: '20px 60px', borderRadius: '999px', background: t.fg, color: t.bg, border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '1.2rem' }}
      >
        Let's Talk
      </motion.button>
    </section>
  );
}

// ── Main App Component ────────────────────────────────────────────────────────
export default function App() {
  return (
    <main style={{ backgroundColor: t.bg, minHeight: "100vh", color: t.fg, fontFamily: 'Syne, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&display=swap');
        body { margin: 0; padding: 0; background: #121414; }
      `}</style>
      
      <Hero />
      
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 40px" }}>
        <h2 style={{ color: t.dim, letterSpacing: '0.2em', fontSize: '14px', marginBottom: '60px' }}>THE HONEST TRUTH</h2>
        {pains.map((item, i) => (
          <PainBlock key={i} item={item} isLast={i === pains.length - 1} />
        ))}
      </div>

      <CTA />
    </main>
  );
}