"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Menu", href: "#menu" },
    { label: "Drinks", href: "#drinks" },
    { label: "About", href: "#about" },
    { label: "Find Us", href: "#find-us" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;700&family=Oswald:wght@400;700&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up {
          opacity: 0;
          animation: fadeUp 0.7s ease forwards;
        }

        @keyframes dropDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dropdown-open {
          animation: dropDown 0.25s ease forwards;
        }
      `}</style>

      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled && !menuOpen ? "bg-black/90 backdrop-blur-sm" : menuOpen ? "bg-black/90 backdrop-blur-sm" : "bg-transparent"}`}>
        {/* Main bar */}
        <div className="w-full h-16 flex items-center justify-center relative">

          {/* Desktop links left */}
          <div className="hidden md:flex items-center gap-12 mr-16">
            {["Menu", "Drinks"].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-white/80 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-200" style={{ fontFamily: "'Raleway', sans-serif" }}>
                {link}
              </a>
            ))}
          </div>

          {/* Logo */}
          <div className="flex flex-col items-center justify-center px-4">
            <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "28px", letterSpacing: "0.05em", color: "#b0b0b0", lineHeight: 1 }}>782</span>
            <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400, fontSize: "9px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>Taphouse</span>
          </div>

          {/* Desktop links right */}
          <div className="hidden md:flex items-center gap-12 ml-16">
            {["About", "Find Us"].map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(" ", "-")}`} className="text-white/80 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-200" style={{ fontFamily: "'Raleway', sans-serif" }}>
                {link}
              </a>
            ))}
          </div>

          {/* Hamburger button */}
          <button
            className="md:hidden absolute right-8 flex flex-col gap-[5px] cursor-pointer p-3"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-[1.5px] bg-white/80 transition-all duration-300" style={{ transform: menuOpen ? "rotate(45deg) translateY(9px)" : "none" }} />
            <span className="block w-5 h-[1.5px] bg-white/80 transition-all duration-300" style={{ opacity: menuOpen ? 0 : 1 }} />
            <span className="block w-5 h-[1.5px] bg-white/80 transition-all duration-300" style={{ transform: menuOpen ? "rotate(-45deg) translateY(-9px)" : "none" }} />
          </button>

        </div>

      </nav>
      {/* Mobile dropdown */}
      {menuOpen && (
         <div className="dropdown-open fixed top-16 left-0 w-full md:hidden flex flex-col items-center gap-6 py-8 px-6 z-40" style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(12px)" }}>
          {navLinks.map((link) => (
            
              <a key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 hover:text-white text-xs tracking-[0.25em] uppercase transition-colors duration-200"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      {/* Hero */}
      <section className="relative w-full h-screen min-h-[600px] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/beer.jpg')", filter: "blur(2px)", transform: "scale(1.05)" }} />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-24">
          <p className="fade-up uppercase mb-3" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400, fontSize: "12px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.6)", animationDelay: "0.1s" }}>
            Port Stanley, Ontario
          </p>
          <h1 className="fade-up uppercase leading-none mb-8" style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "clamp(48px, 8vw, 96px)", letterSpacing: "0.02em", maxWidth: "800px", color: "#fff", animationDelay: "0.25s" }}>
            Cold Drinks,<br />Great Views.
          </h1>
          <div className="fade-up flex gap-4 flex-wrap" style={{ animationDelay: "0.4s" }}>
            <a href="#menu" className="bg-white text-black px-8 py-3 text-xs tracking-widest uppercase hover:bg-white/90 transition-colors duration-200" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700 }}>
              View Menu
            </a>
            <a href="tel:5197824044" className="border border-white/60 text-white px-8 py-3 text-xs tracking-widest uppercase hover:border-white hover:bg-white/10 transition-all duration-200" style={{ fontFamily: "'Raleway', sans-serif" }}>
              Call to Reserve
            </a>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-black" />
        <div className="fade-up absolute bottom-8 left-1/2 -translate-x-1/2 z-10" style={{ animationDelay: "0.55s" }}>
          <div className="w-8 h-8 rounded-full border flex items-center justify-center text-sm" style={{ borderColor: "rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.5)" }}>↓</div>
        </div>
      </section>
    </>
  );
}