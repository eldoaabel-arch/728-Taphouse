"use client";

export default function About() {
  return (
    <section id="about" className="relative w-full py-24 px-8" style={{ backgroundImage: "url('/wood.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black to-transparent z-10" />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="fade-up w-full h-[420px] overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 0 0 6px rgba(255,255,255,0.04), 0 0 0 7px rgba(255,255,255,0.08)", outline: "1px solid rgba(255,255,255,0.06)", animationDelay: "0.1s" }}>
          <img src="/patio.jpg" alt="782 Taphouse patio" className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col gap-6">
          <p className="fade-up uppercase tracking-[0.3em] text-xs" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.5)", animationDelay: "0.15s" }}>
            Our Story
          </p>
          <h2 className="fade-up uppercase leading-tight text-white" style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 52px)", animationDelay: "0.25s" }}>
            Port Stanley's<br />Waterfront Local
          </h2>
          <div className="fade-up w-12 h-[2px]" style={{ backgroundColor: "rgba(255,255,255,0.3)", animationDelay: "0.35s" }} />
          <p className="fade-up" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "15px", color: "rgba(255,255,255,0.75)", lineHeight: "1.8", animationDelay: "0.4s" }}>
            782 Taphouse offers a great selection of delicious, home cooked food for breakfast, lunch and dinner. Choose from a wide variety of burgers, wings, fish &amp; chips, sandwiches, stone oven pizza and more. There&apos;s also a great selection of beer, wine and specialty drinks and coffees.
          </p>
          <p className="fade-up" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "15px", color: "rgba(255,255,255,0.75)", animationDelay: "0.5s" }}>
            Located right beside the lift bridge in Port Stanley.
          </p>
          <a href="#menu" className="fade-up self-start border border-white/50 text-white px-8 py-3 text-xs tracking-widest uppercase hover:border-white hover:bg-white/10 transition-all duration-200 mt-2" style={{ fontFamily: "'Raleway', sans-serif", animationDelay: "0.6s" }}>
            View Menu
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-b from-transparent to-black z-10" />
    </section>
  );
}