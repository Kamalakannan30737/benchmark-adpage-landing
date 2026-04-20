import React, { useEffect, useRef, useState } from "react";

const SLIDES = [
  {
    typed: "Digital Marketing",
    para: "Benchmark Education offers a comprehensive digital marketing course designed to build practical skills in SEO training, social media strategy, and online advertising.",
  },
  {
    typed: "BVoc",
    para: "Benchmark Education provides industry-focused BVoc course programs that combine academic learning with practical training.",
  },
  {
    typed: "Nursing",
    para: "The nursing course at Benchmark Education is designed to build essential healthcare knowledge and practical clinical skills.",
  },
  {
    typed: "MBA",
    para: "Benchmark Education supports access to leading MBA programs abroad designed for future business leaders.",
  },
];

function useTypewriter(word) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | pause | deleting
  const wordRef = useRef(word);
  const charRef = useRef(0);

  useEffect(() => {
    wordRef.current = word;
    charRef.current = 0;
    setText("");
    setPhase("typing");
  }, [word]);

  useEffect(() => {
    let timeout;    
    if (phase === "typing") {
      if (charRef.current < wordRef.current.length) {
        timeout = setTimeout(() => {
          charRef.current += 1;
          setText(wordRef.current.slice(0, charRef.current));
        }, 80);
      } else {
        timeout = setTimeout(() => setPhase("pause"), 1600);
      }
    } else if (phase === "pause") {
      timeout = setTimeout(() => setPhase("deleting"), 400);
    } else if (phase === "deleting") {
      if (charRef.current > 0) {
        timeout = setTimeout(() => {
          charRef.current -= 1;
          setText(wordRef.current.slice(0, charRef.current));
        }, 45);
      }
      // parent controls next word via slideIndex
    }
    return () => clearTimeout(timeout);
  }, [phase, text]);

  return { text, phase };
}

export default function Hero() {
  const canvasRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = SLIDES[slideIndex];
  const { text: typed, phase } = useTypewriter(slide.typed);

  // advance slide when deletion is done
  useEffect(() => {
    if (phase === "deleting" && typed === "") {
      const t = setTimeout(() => setSlideIndex(i => (i + 1) % SLIDES.length), 100);
      return () => clearTimeout(t);
    }
  }, [phase, typed]);

  // canvas particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let pts = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      pts = Array.from({ length: 40 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.3 + 0.4,
        a: Math.random() * 0.4 + 0.15,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(108,99,255,${p.a * 0.35})`;
        ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(108,99,255,${(1 - d / 100) * 0.06})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <>
      <style>{`
        #hero {
          min-height: 100svh;
          display: flex;
          align-items: center;
          padding: 68px clamp(1.25rem, 5vw, 4rem) clamp(3rem, 8vw, 5rem);
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(ellipse 55% 60% at 75% 50%, rgba(108,99,255,.07) 0%, transparent 70%),
            radial-gradient(ellipse 35% 40% at 15% 20%, rgba(255,101,132,.05) 0%, transparent 60%),
            #ffffff;
          gap: clamp(2rem, 5vw, 4rem);
        }

        .hero-grid {
          position: absolute; inset: 0; z-index: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(108,99,255,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(108,99,255,.05) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%);
        }
        .hero-canvas {
          position: absolute; inset: 0; z-index: 1;
          pointer-events: none; width: 100%; height: 100%;
        }

        /* ── LAYOUT ── */
        .hero-inner {
          position: relative; z-index: 2;
          width: 100%;
          display: flex;
          align-items: center;
          gap: clamp(2rem, 5vw, 4rem);
          flex-wrap: wrap;
        }

        .hero-content {
          flex: 1 1 320px;
          min-width: 0;
        }

        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 5px 14px; border-radius: 50px;
          border: 1px solid rgba(108,99,255,.25);
          background: rgba(108,99,255,.07);
          font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #6c63ff;
          margin-bottom: clamp(16px, 3vw, 24px);
          animation: fadeUp 0.7s ease both;
          font-family: 'Outfit', sans-serif;
          white-space: nowrap;
        }
        .eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%; background: #6c63ff;
          animation: dotPulse 2s infinite; flex-shrink: 0;
        }
        @keyframes dotPulse { 0%,100%{opacity:1;} 50%{opacity:.3;} }

        /* single-line h1 static */
        .hero-h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(32px, 5.5vw, 64px);
          font-weight: 800;
          line-height: 1.08;
          white-space: nowrap;
          margin-bottom: 4px;
          color: #0d0d1a;
          animation: fadeUp 0.7s 0.1s ease both;
        }
        .grad-text {
          background: linear-gradient(90deg, #6c63ff, #ff6584);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }

        /* typewriter line */
        .hero-typewriter {
          font-family: 'Syne', sans-serif;
          font-size: clamp(32px, 5.5vw, 64px);
          font-weight: 800;
          line-height: 1.08;
          white-space: nowrap;
          color: #0d0d1a;
          margin-bottom: clamp(16px, 3vw, 22px);
          min-height: 1.12em;
          animation: fadeUp 0.7s 0.15s ease both;
        }
        .cursor::after {
          content: '|'; color: #6c63ff; margin-left: 2px;
          animation: blink 0.75s step-end infinite;
        }
        @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0;} }

        /* paragraph — 2 lines, transitions with slide */
        .hero-p {
          font-family: 'Outfit', sans-serif;
          font-size: clamp(14px, 1.8vw, 16px);
          color: #6b6b8a;
          line-height: 1.65;
          max-width: 440px;
          margin-bottom: clamp(24px, 4vw, 36px);
          animation: fadeUp 0.7s 0.2s ease both;
          /* exactly 2 lines */
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          /* smooth crossfade */
          transition: opacity 0.3s ease;
        }

        .hero-ctas {
          display: flex; gap: 12px; flex-wrap: wrap;
          animation: fadeUp 0.7s 0.25s ease both;
        }
        .cta-primary {
          padding: clamp(11px,1.5vw,13px) clamp(22px,3vw,30px);
          border-radius: 50px;
          background: linear-gradient(135deg, #6c63ff, #ff6584);
          color: #fff; border: none;
          font-size: clamp(13px,1.5vw,15px); font-weight: 500; cursor: pointer;
          box-shadow: 0 4px 22px rgba(108,99,255,.3);
          transition: transform 0.2s, box-shadow 0.2s;
          font-family: 'Outfit', sans-serif; white-space: nowrap;
        }
        .cta-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(108,99,255,.45); }
        .cta-secondary {
          padding: clamp(11px,1.5vw,13px) clamp(22px,3vw,30px);
          border-radius: 50px; background: transparent; color: #0d0d1a;
          border: 1px solid rgba(108,99,255,.22);
          font-size: clamp(13px,1.5vw,15px); font-weight: 400; cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          font-family: 'Outfit', sans-serif; white-space: nowrap;
        }
        .cta-secondary:hover { border-color: #6c63ff; background: rgba(108,99,255,.04); }

        /* ── ORB VISUAL ── */
        .hero-visual {
          flex: 1 1 280px;
          display: flex; align-items: center; justify-content: center;
          position: relative; z-index: 2;
        }

        .orb-scene {
          position: relative;
          width: clamp(260px, 38vw, 420px);
          height: clamp(260px, 38vw, 420px);
          animation: floatScene 6s ease-in-out infinite;
        }
        @keyframes floatScene { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-14px);} }

        .ring {
          position: absolute; border-radius: 50%;
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          /* keep rings contained — they must NOT overflow the scene box */
        }
        .ring1 {
          width: 92%; height: 92%;
          border: 1px solid rgba(108,99,255,.2);
          animation: spin1 14s linear infinite;
        }
        .ring2 {
          width: 72%; height: 72%;
          border: 1px solid rgba(255,101,132,.18);
          animation: spin2 10s linear infinite reverse;
        }
        @keyframes spin1 { from{transform:translate(-50%,-50%) rotate(0deg);} to{transform:translate(-50%,-50%) rotate(360deg);} }
        @keyframes spin2 { from{transform:translate(-50%,-50%) rotate(0deg);} to{transform:translate(-50%,-50%) rotate(360deg);} }

        .ring1::before,.ring1::after,.ring2::before { content:''; position:absolute; border-radius:50%; }
        .ring1::before { width:9px;height:9px;background:#6c63ff;box-shadow:0 0 10px #6c63ff;top:-4.5px;left:calc(50% - 4.5px); }
        .ring1::after  { width:7px;height:7px;background:#ff6584;box-shadow:0 0 8px #ff6584;bottom:-3.5px;left:calc(50% - 3.5px); }
        .ring2::before { width:6px;height:6px;background:#f5c842;box-shadow:0 0 8px #f5c842;top:-3px;left:calc(50% - 3px); }

        .sphere {
          position: absolute; top:50%; left:50%;
          width: 47%; height: 47%;
          transform: translate(-50%,-50%);
          border-radius: 50%;
          background:
            radial-gradient(circle at 35% 30%, rgba(255,255,255,.9) 0%, transparent 50%),
            linear-gradient(135deg, rgba(108,99,255,.85), rgba(255,101,132,.6));
          box-shadow:
            0 20px 60px rgba(108,99,255,.22),
            0 4px 24px rgba(108,99,255,.12),
            inset 0 -8px 24px rgba(255,101,132,.18);
          border: 1px solid rgba(255,255,255,.6);
        }
        .sphere-shine {
          position:absolute;top:18%;left:22%;width:38%;height:26%;
          border-radius:50%;background:rgba(255,255,255,.55);filter:blur(6px);
        }

        .chip {
          position: absolute; padding: 6px 13px; border-radius: 50px;
          background: #fff; border: 1px solid rgba(108,99,255,.14);
          font-size: clamp(10px,1.2vw,12px); font-weight: 500; white-space: nowrap;
          display: flex; align-items: center; gap: 6px;
          box-shadow: 0 4px 18px rgba(0,0,0,.07); color: #0d0d1a;
          font-family: 'Outfit', sans-serif;
        }
        .chip-dot { width:6px; height:6px; border-radius:50%; flex-shrink:0; }
        .chip1 { top:8%; right:-2%; animation: cf1 4s ease-in-out infinite; }
        .chip2 { bottom:16%; left:-6%; animation: cf2 5s ease-in-out infinite 0.5s; }
        .chip3 { top:50%; right:-10%; animation: cf3 4.5s ease-in-out infinite 1s; }
        @keyframes cf1 { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-7px);} }
        @keyframes cf2 { 0%,100%{transform:translateY(0);} 50%{transform:translateY(7px);} }
        @keyframes cf3 { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-5px);} }

        /* ── MOBILE STACKING ── */
        @media (max-width: 768px) {
          #hero {
            flex-direction: column;
            padding-top: calc(68px + 2rem);
            text-align: center;
          }
          .hero-inner { flex-direction: column; align-items: center; }
          .hero-content { flex: none; width: 100%; }
          .hero-eyebrow { margin-left: auto; margin-right: auto; display: inline-flex; }
          .hero-h1, .hero-typewriter { white-space: normal; word-break: break-word; }
          .hero-p { margin-left: auto; margin-right: auto; -webkit-line-clamp: 3; }
          .hero-ctas { justify-content: center; }
          .hero-visual { width: 100%; max-width: 340px; }
          .chip1 { right: -4%; }
          .chip3 { right: -12%; }
        }

        @media (max-width: 420px) {
          .orb-scene { width: 240px; height: 240px; }
          .chip { font-size: 10px; padding: 5px 10px; }
          .chip2 { left: -8%; }
          .chip3 { right: -14%; }
        }

        @keyframes fadeUp { from{opacity:0;transform:translateY(18px);} to{opacity:1;transform:translateY(0);} }
      `}</style>

      <section id="hero">
        <div className="hero-grid" />
        <canvas ref={canvasRef} className="hero-canvas" />

        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              At Benchmark Education
            </div>

            <div className="hero-h1">
              <span className="grad-text">Build Your Future in</span>
            </div>

            <div className="hero-typewriter">
              <span className="cursor">{typed}</span>
            </div>

            <p className="hero-p" key={slideIndex}>
              {slide.para}
            </p>

            <div className="hero-ctas">
              <button className="cta-primary">Start for Free</button>
              <button className="cta-secondary">Watch Demo ▶</button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orb-scene">
              <div className="ring ring1" />
              <div className="ring ring2" />
              <div className="sphere"><div className="sphere-shine" /></div>
              <div className="chip chip1">
                <span className="chip-dot" style={{ background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
                AI Active
              </div>
              <div className="chip chip2">
                <span className="chip-dot" style={{ background: "#f5c842", boxShadow: "0 0 6px #f5c842" }} />
                +240% Growth
              </div>
              <div className="chip chip3">
                <span className="chip-dot" style={{ background: "#ff6584", boxShadow: "0 0 6px #ff6584" }} />
                98% Uptime
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
