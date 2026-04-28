export default function Footer() {
  return (
    <footer className="w-full bg-black px-8 py-12" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center">

        {/* Left — Contact info */}
        <div className="flex flex-col gap-3 text-center md:text-left">
          <p className="uppercase tracking-widest text-xs mb-1" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.4)" }}>Contact Info</p>
          <a href="tel:5197824044" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(255,255,255,0.7)" }} className="hover:text-white transition-colors duration-200">
            519-782-4044
          </a>
          <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(255,255,255,0.7)", lineHeight: "1.7" }}>
            305 Bridge St<br />Port Stanley, ON N5L 1C2
          </p>
        </div>

        {/* Center — Logo + socials + copyright */}
        <div className="flex flex-col items-center gap-5">
          <div className="flex flex-col items-center">
            <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "36px", color: "#b0b0b0", letterSpacing: "0.05em", lineHeight: 1 }}>782</span>
            <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400, fontSize: "10px", letterSpacing: "0.35em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase" }}>Taphouse</span>
          </div>
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>follow us</span>
            <div className="flex gap-2 ml-2">
              <a href="https://www.facebook.com/782taphouse" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-9 h-9 border border-white/15 hover:border-white/40 hover:bg-white/05 transition-all duration-200" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a href="https://www.instagram.com/782taphouse/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-9 h-9 border border-white/15 hover:border-white/40 hover:bg-white/05 transition-all duration-200" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="4" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/><circle cx="17.5" cy="6.5" r="0.75" fill="rgba(255,255,255,0.5)"/></svg>
              </a>
            </div>
          </div>
          <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.08em" }}>
            © {new Date().getFullYear()} 782 Taphouse
          </p>
        </div>

        {/* Right — Nav links */}
        <div className="flex flex-col gap-3 text-center md:text-right">
          <p className="uppercase tracking-widest text-xs mb-1" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.4)" }}>Quick Links</p>
          {["Menu", "Drinks", "About", "Find Us"].map((link) => (
            
              <a key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-xs tracking-widest uppercase hover:text-white transition-colors duration-200"
              style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.4)" }}
            >
              {link}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}