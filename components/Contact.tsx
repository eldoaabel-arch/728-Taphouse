"use client";

export default function Contact() {
  return (
    <section id="find-us" className="relative w-full px-8 py-24" style={{ backgroundImage: "url('/wood.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black to-transparent z-10" />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 max-w-6xl mx-auto pt-24">
        <div className="text-center mb-16">
          <p className="fade-up uppercase tracking-[0.3em] text-xs mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.5)", animationDelay: "0.1s" }}>
            Come See Us
          </p>
          <h2 className="fade-up uppercase text-white" style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 52px)", animationDelay: "0.2s" }}>
            Find Us
          </h2>
          <div className="fade-up w-12 h-[2px] mx-auto mt-4" style={{ backgroundColor: "rgba(255,255,255,0.3)", animationDelay: "0.3s" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-6">
            <div className="fade-up" style={{ animationDelay: "0.2s" }}>
              <p className="uppercase tracking-widest text-xs mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.4)" }}>Address</p>
              <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "15px", color: "rgba(255,255,255,0.8)", lineHeight: "1.8" }}>
                305 Bridge St<br />Port Stanley, ON N5L 1C2
              </p>
            </div>
            <div className="fade-up" style={{ animationDelay: "0.3s" }}>
              <p className="uppercase tracking-widest text-xs mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.4)" }}>Phone</p>
              <a href="tel:5197824044" className="hover:text-white transition-colors duration-200" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "15px", color: "rgba(255,255,255,0.8)" }}>
                519-782-4044
              </a>
            </div>
            <div className="fade-up" style={{ animationDelay: "0.4s" }}>
              <p className="uppercase tracking-widest text-xs mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.4)" }}>Follow Us</p>
              <div className="flex gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 border border-white/20 hover:border-white/60 hover:bg-white/10 transition-all duration-200" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 border border-white/20 hover:border-white/60 hover:bg-white/10 transition-all duration-200" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="4" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5"/><circle cx="17.5" cy="6.5" r="0.75" fill="rgba(255,255,255,0.7)"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="fade-up" style={{ animationDelay: "0.3s" }}>
            <p className="uppercase tracking-widest text-xs mb-6" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.4)" }}>Hours</p>
            <div className="flex flex-col gap-3">
              {[
                { day: "Monday", hours: "11:00 AM – 10:00 PM" },
                { day: "Tuesday", hours: "11:00 AM – 10:00 PM" },
                { day: "Wednesday", hours: "11:00 AM – 10:00 PM" },
                { day: "Thursday", hours: "11:00 AM – 11:00 PM" },
                { day: "Friday", hours: "11:00 AM – 12:00 AM" },
                { day: "Saturday", hours: "10:00 AM – 12:00 AM" },
                { day: "Sunday", hours: "10:00 AM – 10:00 PM" },
              ].map(({ day, hours }) => (
                <div key={day} className="flex justify-between border-b pb-2" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400, fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>{day}</span>
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "13px", color: "rgba(255,255,255,0.8)" }}>{hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="fade-up" style={{ animationDelay: "0.4s" }}>
            <p className="uppercase tracking-widest text-xs mb-6" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.4)" }}>Get in Touch</p>
            <div className="flex flex-col gap-4">
              <input type="text" placeholder="Your Name" className="w-full bg-transparent border-b px-0 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-white/60 transition-colors duration-200" style={{ fontFamily: "'Raleway', sans-serif", borderColor: "rgba(255,255,255,0.2)", borderTop: "none", borderLeft: "none", borderRight: "none" }} />
              <input type="email" placeholder="Your Email" className="w-full bg-transparent border-b px-0 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-white/60 transition-colors duration-200" style={{ fontFamily: "'Raleway', sans-serif", borderColor: "rgba(255,255,255,0.2)", borderTop: "none", borderLeft: "none", borderRight: "none" }} />
              <textarea placeholder="Your Message" rows={4} className="w-full bg-transparent border-b px-0 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-white/60 transition-colors duration-200 resize-none" style={{ fontFamily: "'Raleway', sans-serif", borderColor: "rgba(255,255,255,0.2)", borderTop: "none", borderLeft: "none", borderRight: "none" }} />
              <button className="self-start border border-white/50 text-white px-8 py-3 text-xs tracking-widest uppercase hover:border-white hover:bg-white/10 transition-all duration-200 mt-2 cursor-pointer" style={{ fontFamily: "'Raleway', sans-serif" }}>
                Send Message
              </button>
            </div>
          </div>
        </div>

        <div className="fade-up mt-16 w-full h-64 overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.1)", animationDelay: "0.5s" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2921.0!2d-81.2167!3d42.6667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882f1e0e0e0e0e0f%3A0x0!2s305+Bridge+St%2C+Port+Stanley%2C+ON!5e0!3m2!1sen!2sca!4v1"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(90%)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}