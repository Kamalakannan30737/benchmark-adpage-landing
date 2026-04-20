import React, { useState, useEffect } from "react";
// import image from '../assets/Logo.png'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 clamp(1.25rem, 5vw, 4rem);
          height: 68px;
          background: ${scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.85)"};
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(108,99,255,0.1);
          transition: background 0.3s;
        }
        .nav-logo {
          display: flex; align-items: center; gap: 10px;
          cursor: pointer; text-decoration: none; transition: opacity 0.2s;
          flex-shrink: 0;
        }
        .nav-logo:hover { opacity: 0.75; }
        .logo-orb {
          width: 34px; height: 34px; border-radius: 9px;
          background: linear-gradient(135deg, #6c63ff, #ff6584);
          display: flex; align-items: center; justify-content: center;
          font-size: 17px; font-weight: 800; color: #fff;
          font-family: 'Syne', sans-serif;
          box-shadow: 0 4px 14px rgba(108,99,255,0.35);
          flex-shrink: 0;
        }
        .logo-name {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 20px;
          background: linear-gradient(90deg, #6c63ff, #ff6584);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .nav-btn {
          padding: 10px 26px; border-radius: 50px; cursor: pointer;
          font-family: 'Outfit', sans-serif; font-weight: 500; font-size: 14px;
          background: linear-gradient(135deg, #6c63ff, #ff6584);
          color: #fff; border: none;
          box-shadow: 0 4px 18px rgba(108,99,255,0.3);
          transition: transform 0.2s, box-shadow 0.2s; letter-spacing: 0.3px;
          white-space: nowrap;
        }
        .nav-btn:hover { transform: scale(1.04); box-shadow: 0 6px 28px rgba(108,99,255,0.45); }

        /* hamburger */
        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          cursor: pointer; background: none; border: none; padding: 4px;
        }
        .hamburger span {
          display: block; width: 22px; height: 2px;
          background: #0d0d1a; border-radius: 2px;
          transition: transform 0.3s, opacity 0.3s;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* mobile menu */
        .mobile-menu {
          display: none; position: fixed;
          top: 68px; left: 0; right: 0; z-index: 999;
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(108,99,255,0.1);
          padding: 1.5rem clamp(1.25rem, 5vw, 2rem);
          flex-direction: column; gap: 1rem;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu .nav-btn { width: 100%; text-align: center; padding: 13px; }

        @media (max-width: 640px) {
          .hamburger { display: flex; }
          .nav-btn.desktop-only { display: none; }
        }
      `}</style>

      <nav className="nav">
        <a className="nav-logo" href="#" onClick={e => e.preventDefault()}>
          <div className="logo-orb">N</div>
          <span className="logo-name">Nexora</span>
        </a>
        <button className="nav-btn desktop-only">Get Started →</button>
        <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="nav-btn" onClick={() => setMenuOpen(false)}>Get Started →</button>
      </div>
    </>
  );
}
