import React, { useState } from "react";

/* ─── HOW IT WORKS ─── */
//  

/* ─── PRICING ─── */
// const PLANS = [
//   {
//     name: "Starter", price: "$0", period: "/mo", cta: "Start Free", popular: false,
//     desc: "Perfect for individuals and small teams getting started.",
//     features: ["Up to 5 users", "10 automations", "5 integrations", "Email support", "Basic analytics"],
//   },
//   {
//     name: "Pro", price: "$49", period: "/mo", cta: "Start Free Trial", popular: true,
//     desc: "The complete toolkit for fast-growing teams.",
//     features: ["Up to 50 users", "Unlimited automations", "200+ integrations", "Priority support", "Advanced analytics", "Custom workflows", "SSO & SAML"],
//   },
//   {
//     name: "Enterprise", price: "Custom", period: "", cta: "Talk to Sales", popular: false,
//     desc: "For large organizations with custom requirements.",
//     features: ["Unlimited users", "Dedicated infrastructure", "Custom SLA", "Dedicated CSM", "Audit logs", "On-premise option"],
//   },
// ];

// export function Pricing() {
//   return (
//     <>
//       <style>{`
//         #pricing {
//           padding: clamp(64px,10vw,112px) clamp(1.25rem,5vw,4rem);
//           background: #fff;
//           text-align: center;
//         }
//         #pricing .section-tag { display:inline-flex;align-items:center;gap:8px;padding:5px 14px;border-radius:50px;border:1px solid rgba(108,99,255,.22);background:rgba(108,99,255,.06);font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6c63ff;font-family:'Outfit',sans-serif;margin-bottom:16px; }
//         #pricing .section-title { font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(28px,4.5vw,52px);color:#0d0d1a;line-height:1.1;margin-bottom:14px; }
//         #pricing .section-sub { font-family:'Outfit',sans-serif;font-size:clamp(14px,1.8vw,16px);color:#6b6b8a;line-height:1.6;max-width:480px;margin:0 auto clamp(40px,6vw,60px); }
//         .pricing-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(min(100%,260px),1fr));
//           gap: clamp(14px,2vw,20px);
//           align-items: stretch;
//         }
//         .price-card {
//           border-radius: 18px; padding: clamp(24px,3vw,32px);
//           border: 1px solid rgba(108,99,255,.12);
//           background: #fafafa;
//           display: flex; flex-direction: column;
//           text-align: left;
//           transition: transform 0.25s, box-shadow 0.25s;
//         }
//         .price-card:hover { transform: translateY(-4px); }
//         .price-card.popular {
//           background: linear-gradient(160deg,#6c63ff,#8b5cf6,#ff6584);
//           border-color: transparent;
//           box-shadow: 0 16px 48px rgba(108,99,255,.35);
//         }
//         .popular-badge {
//           display: inline-block; padding: 4px 12px; border-radius: 50px;
//           background: rgba(255,255,255,.2); font-size: 11px; letter-spacing: 1.5px;
//           text-transform: uppercase; color: #fff; font-family: 'Outfit',sans-serif;
//           margin-bottom: 14px; width: fit-content;
//         }
//         .plan-name { font-family:'Syne',sans-serif; font-weight:700; font-size:clamp(16px,2vw,18px); color:#0d0d1a; margin-bottom:6px; }
//         .price-card.popular .plan-name { color:#fff; }
//         .plan-desc { font-family:'Outfit',sans-serif; font-size:13px; color:#6b6b8a; margin-bottom:20px; line-height:1.5; }
//         .price-card.popular .plan-desc { color:rgba(255,255,255,.75); }
//         .plan-price { font-family:'Syne',sans-serif; font-weight:800; font-size:clamp(32px,5vw,44px); color:#0d0d1a; line-height:1; margin-bottom:4px; }
//         .price-card.popular .plan-price { color:#fff; }
//         .plan-period { font-family:'Outfit',sans-serif; font-size:13px; color:#6b6b8a; margin-bottom:24px; }
//         .price-card.popular .plan-period { color:rgba(255,255,255,.7); }
//         .plan-features { list-style:none; display:flex; flex-direction:column; gap:10px; flex:1; margin-bottom:24px; }
//         .plan-features li { font-family:'Outfit',sans-serif; font-size:13px; color:#0d0d1a; display:flex; align-items:center; gap:8px; }
//         .price-card.popular .plan-features li { color:rgba(255,255,255,.9); }
//         .plan-features li::before { content:'✓'; font-weight:700; color:#6c63ff; flex-shrink:0; }
//         .price-card.popular .plan-features li::before { color:#fff; }
//         .plan-cta {
//           padding: 12px 0; border-radius: 50px; width:100%;
//           font-family:'Outfit',sans-serif; font-weight:500; font-size:14px; cursor:pointer;
//           border: 1.5px solid rgba(108,99,255,.3); background:transparent; color:#6c63ff;
//           transition: background 0.2s, color 0.2s;
//         }
//         .plan-cta:hover { background:rgba(108,99,255,.08); }
//         .price-card.popular .plan-cta {
//           background:#fff; color:#6c63ff; border-color:transparent;
//           box-shadow: 0 4px 16px rgba(0,0,0,.15);
//         }
//         .price-card.popular .plan-cta:hover { background:rgba(255,255,255,.9); }
//       `}</style>
//       <section id="pricing">
//         <span className="section-tag">✦ Pricing</span>
//         <h2 className="section-title">Simple, transparent pricing</h2>
//         <p className="section-sub">Start free. Scale when you're ready. No hidden fees, no surprises.</p>
//         <div className="pricing-grid">
//           {PLANS.map(p => (
//             <div className={`price-card${p.popular ? " popular" : ""}`} key={p.name}>
//               {p.popular && <span className="popular-badge">Most Popular</span>}
//               <div className="plan-name">{p.name}</div>
//               <div className="plan-desc">{p.desc}</div>
//               <div className="plan-price">{p.price}</div>
//               <div className="plan-period">{p.period || "\u00a0"}</div>
//               <ul className="plan-features">
//                 {p.features.map(f => <li key={f}>{f}</li>)}
//               </ul>
//               <button className="plan-cta">{p.cta}</button>
//             </div>
//           ))}
//         </div>
//       </section>
//     </>
//   );
// }

/* ─── TESTIMONIALS ─── */
const TESTIMONIALS = [
  { name: "Sarah Chen", role: "Head of Product, Stripe", avatar: "SC", color: "#6c63ff", quote: "Nexora cut our sprint planning time by 60%. The AI suggestions are eerily accurate — it's like having a chief of staff that never sleeps." },
  { name: "Marcus Reid", role: "CTO, Vercel", avatar: "MR", color: "#22c55e", quote: "We evaluated 12 tools and Nexora was the only one that felt built for how engineering teams actually work. The integrations are flawless." },
  { name: "Priya Sharma", role: "VP Operations, Notion", avatar: "PS", color: "#ff6584", quote: "Setup took 2 hours. ROI showed in week one. I've never had a vendor onboarding experience this smooth in my 12-year career." },
  { name: "James Park", role: "Founder, Linear", avatar: "JP", color: "#f5c842", quote: "The analytics surfaced patterns we'd been missing for months. We rerouted 3 workflows and saved $40k/quarter. Remarkable product." },
  { name: "Lena Torres", role: "Director of Growth, Loom", avatar: "LT", color: "#a855f7", quote: "Finally, a platform that grows with us. We went from 10 to 300 users without any friction. The team loves it." },
  { name: "David Kim", role: "Engineering Lead, GitHub", avatar: "DK", color: "#06b6d4", quote: "I was sceptical of 'AI-powered' claims. Nexora proved me wrong. The automation quality is production-grade from day one." },
];

export function Testimonials() {
  return (
    <>
      <style>{`
        #testimonials {
          padding: clamp(64px,10vw,112px) clamp(1.25rem,5vw,4rem);
          background: #f8f7ff; overflow: hidden;
        }
        #testimonials .section-tag { display:inline-flex;align-items:center;gap:8px;padding:5px 14px;border-radius:50px;border:1px solid rgba(108,99,255,.22);background:rgba(108,99,255,.06);font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6c63ff;font-family:'Outfit',sans-serif;margin-bottom:16px; }
        #testimonials .section-title { font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(28px,4.5vw,52px);color:#0d0d1a;line-height:1.1;margin-bottom:clamp(32px,5vw,52px); }
        .testi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%,280px),1fr));
          gap: clamp(14px,2vw,20px);
        }
        .testi-card {
          background: #fff; border-radius: 16px;
          border: 1px solid rgba(108,99,255,.1);
          padding: clamp(20px,3vw,26px);
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .testi-card:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(108,99,255,.1); }
        .testi-stars { font-size: 13px; color: #f5c842; margin-bottom: 12px; letter-spacing: 2px; }
        .testi-quote {
          font-family: 'Outfit', sans-serif; font-size: clamp(13px,1.5vw,14px);
          color: #0d0d1a; line-height: 1.65; margin-bottom: 20px;
          font-style: italic;
        }
        .testi-author { display:flex; align-items:center; gap:12px; }
        .testi-avatar {
          width:40px; height:40px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          font-family:'Syne',sans-serif; font-weight:700; font-size:13px; color:#fff;
          flex-shrink:0;
        }
        .testi-name { font-family:'Syne',sans-serif; font-weight:700; font-size:14px; color:#0d0d1a; }
        .testi-role { font-family:'Outfit',sans-serif; font-size:12px; color:#6b6b8a; }
      `}</style>
      <section id="testimonials">
        <span className="section-tag">✦ Testimonials</span>
        <h2 className="section-title">Loved by teams worldwide</h2>
        <div className="testi-grid">
          {TESTIMONIALS.map(t => (
            <div className="testi-card" key={t.name}>
              <div className="testi-stars">★★★★★</div>
              <p className="testi-quote">"{t.quote}"</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: t.color }}>{t.avatar}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ─── FAQ ─── */
const FAQS = [
  { q: "Is there a free plan?", a: "Yes! Our Starter plan is free forever for up to 5 users with core features included. No credit card required to get started." },
  { q: "How does the AI automation work?", a: "Nexora's AI analyzes your existing workflows and suggests optimizations. It learns from your team's patterns over time and continuously improves its recommendations." },
  { q: "Can I migrate from another tool?", a: "Absolutely. We offer white-glove migration support for teams coming from Asana, Monday.com, Jira, and more. Our team handles the full data transfer." },
  { q: "How secure is my data?", a: "We are SOC 2 Type II certified with AES-256 encryption at rest and TLS 1.3 in transit. Your data is never shared with third parties or used to train AI models." },
  { q: "Do you offer annual billing discounts?", a: "Yes — annual billing saves you 25% compared to monthly. Enterprise customers can also negotiate custom multi-year agreements." },
  { q: "What integrations are supported?", a: "Nexora natively integrates with 200+ tools including Slack, GitHub, Notion, Figma, Stripe, Salesforce, HubSpot, Google Workspace, and many more." },
];

export function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <>
      <style>{`
        #faq {
          padding: clamp(64px,10vw,112px) clamp(1.25rem,5vw,4rem);
          background: #fff; max-width: 860px; margin: 0 auto;
          box-sizing: border-box; width: 100%;
        }
        #faq .section-tag { display:inline-flex;align-items:center;gap:8px;padding:5px 14px;border-radius:50px;border:1px solid rgba(108,99,255,.22);background:rgba(108,99,255,.06);font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6c63ff;font-family:'Outfit',sans-serif;margin-bottom:16px; }
        #faq .section-title { font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(28px,4.5vw,52px);color:#0d0d1a;line-height:1.1;margin-bottom:clamp(32px,5vw,48px); }
        .faq-item {
          border-bottom: 1px solid rgba(108,99,255,.1);
          padding: clamp(16px,2.5vw,22px) 0;
        }
        .faq-q {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          cursor: pointer; font-family:'Syne',sans-serif; font-weight:600;
          font-size: clamp(14px,2vw,16px); color:#0d0d1a;
          background:none; border:none; width:100%; text-align:left; padding:0;
        }
        .faq-q:hover { color:#6c63ff; }
        .faq-icon {
          width:22px; height:22px; border-radius:50%; flex-shrink:0;
          background:rgba(108,99,255,.1); color:#6c63ff;
          display:flex; align-items:center; justify-content:center;
          font-size:14px; transition:transform 0.3s;
        }
        .faq-icon.open { transform:rotate(45deg); }
        .faq-a {
          font-family:'Outfit',sans-serif; font-size:clamp(13px,1.6vw,14px); color:#6b6b8a;
          line-height:1.7; max-height:0; overflow:hidden;
          transition:max-height 0.35s ease, padding 0.35s;
        }
        .faq-a.open { max-height:200px; padding-top:12px; }
      `}</style>
      <section id="faq" style={{ maxWidth: "100%", padding: `clamp(64px,10vw,112px) clamp(1.25rem,5vw,4rem)` }}>
        <span className="section-tag">✦ FAQ</span>
        <h2 className="section-title">Frequently asked questions</h2>
        {FAQS.map((f, i) => (
          <div className="faq-item" key={i}>
            <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
              {f.q}
              <span className={`faq-icon${open === i ? " open" : ""}`}>+</span>
            </button>
            <div className={`faq-a${open === i ? " open" : ""}`}>{f.a}</div>
          </div>
        ))}
      </section>
    </>
  );
}

/* ─── FOOTER ─── */
export function Footer() {
  return (
    <>
      <style>{`
        footer {
          background: #0d0d1a;
          padding: clamp(48px,8vw,80px) clamp(1.25rem,5vw,4rem) clamp(24px,4vw,36px);
        }
        .footer-top {
          display:flex; gap:clamp(2rem,5vw,4rem); flex-wrap:wrap;
          margin-bottom:clamp(32px,5vw,52px);
          border-bottom:1px solid rgba(255,255,255,.07);
          padding-bottom:clamp(32px,5vw,52px);
        }
        .footer-brand { flex:2 1 220px; }
        .footer-logo-row { display:flex; align-items:center; gap:10px; margin-bottom:14px; }
        .f-orb {
          width:32px;height:32px;border-radius:8px;
          background:linear-gradient(135deg,#6c63ff,#ff6584);
          display:flex;align-items:center;justify-content:center;
          font-size:16px;font-weight:800;color:#fff;font-family:'Syne',sans-serif;
        }
        .f-name { font-family:'Syne',sans-serif;font-weight:700;font-size:18px;color:#fff; }
        .footer-tagline { font-family:'Outfit',sans-serif;font-size:14px;color:rgba(255,255,255,.45);line-height:1.6;max-width:240px; }
        .footer-col { flex:1 1 140px; }
        .footer-col-title { font-family:'Syne',sans-serif;font-weight:700;font-size:13px;color:#fff;margin-bottom:14px;letter-spacing:.5px; }
        .footer-col a { display:block;font-family:'Outfit',sans-serif;font-size:13px;color:rgba(255,255,255,.45);margin-bottom:9px;text-decoration:none;transition:color .2s; }
        .footer-col a:hover { color:#fff; }
        .footer-bottom { display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px; }
        .footer-copy { font-family:'Outfit',sans-serif;font-size:12px;color:rgba(255,255,255,.28); }
        .footer-socials { display:flex;gap:12px; }
        .social-btn {
          width:32px;height:32px;border-radius:8px;
          background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.1);
          display:flex;align-items:center;justify-content:center;
          font-size:14px;cursor:pointer;transition:background .2s;text-decoration:none;
        }
        .social-btn:hover { background:rgba(108,99,255,.3); }
      `}</style>
      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo-row">
              <div className="f-orb">N</div>
              <span className="f-name">Nexora</span>
            </div>
            <p className="footer-tagline">The AI workspace that helps teams move faster and grow smarter.</p>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Product</div>
            {["Features","Pricing","Changelog","Roadmap"].map(l=><a key={l} href="#">{l}</a>)}
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Company</div>
            {["About","Blog","Careers","Press"].map(l=><a key={l} href="#">{l}</a>)}
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Legal</div>
            {["Privacy","Terms","Security","Cookies"].map(l=><a key={l} href="#">{l}</a>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© {new Date().getFullYear()} Nexora, Inc. All rights reserved.</span>
          <div className="footer-socials">
            {["𝕏","in","gh","▶"].map(s=>(
              <a key={s} href="#" className="social-btn" style={{color:"rgba(255,255,255,.6)",fontFamily:"monospace"}}>{s}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
