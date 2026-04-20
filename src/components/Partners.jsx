import React from "react";

const PARTNERS = [
  { name: "Stripe",   icon: "💳" },
  { name: "Vercel",   icon: "▲"  },
  { name: "Notion",   icon: "📝" },
  { name: "Figma",    icon: "🎨" },
  { name: "Linear",   icon: "⚡" },
  { name: "Loom",     icon: "🎬" },
  { name: "Slack",    icon: "#"  },
  { name: "GitHub",   icon: "⬡"  },
  { name: "Supabase", icon: "🟢" },
  { name: "Resend",   icon: "✉"  },
];

const ALL = [...PARTNERS, ...PARTNERS];

export default function Partners() {
  return (
    <>
      <style>{`
        #partners {
          padding: clamp(48px, 8vw, 80px) 0;
          background: #f8f7ff;
          border-top: 1px solid rgba(108,99,255,.08);
          overflow: hidden;
        }
        .partners-label {
          text-align: center; margin-bottom: clamp(28px, 5vw, 44px);
          font-size: 11px; letter-spacing: 3px; text-transform: uppercase;
          color: #6b6b8a; font-family: 'Outfit', sans-serif;
        }
        .ticker-outer { position: relative; overflow: hidden; width: 100%; }
        .ticker-outer::before, .ticker-outer::after {
          content:''; position:absolute; top:0; bottom:0; z-index:2; width:clamp(60px,12vw,180px); pointer-events:none;
        }
        .ticker-outer::before { left:0; background:linear-gradient(90deg,#f8f7ff,transparent); }
        .ticker-outer::after  { right:0; background:linear-gradient(270deg,#f8f7ff,transparent); }
        .ticker-track {
          display:flex; width:max-content;
          animation:ticker 26s linear infinite;
        }
        .ticker-track:hover { animation-play-state:paused; }
        @keyframes ticker { from{transform:translateX(0);} to{transform:translateX(-50%);} }
        .partner-logo {
          display:flex; align-items:center; gap:10px;
          padding: 0 clamp(20px, 4vw, 44px);
          height: clamp(56px, 8vw, 68px);
          border-right: 1px solid rgba(108,99,255,.08);
          opacity:.4; transition:opacity .3s; cursor:default; white-space:nowrap; flex-shrink:0;
        }
        .partner-logo:hover { opacity:1; }
        .p-icon {
          width:28px; height:28px; border-radius:7px;
          display:flex; align-items:center; justify-content:center; font-size:14px;
          background:rgba(108,99,255,.08); flex-shrink:0;
        }
        .p-name { font-family:'Syne',sans-serif; font-weight:600; font-size:clamp(13px,1.8vw,15px); color:#0d0d1a; }
      `}</style>

      <section id="partners">
        <p className="partners-label">Trusted by world-class teams</p>
        <div className="ticker-outer">
          <div className="ticker-track">
            {ALL.map((p, i) => (
              <div className="partner-logo" key={i}>
                <div className="p-icon">{p.icon}</div>
                <span className="p-name">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
