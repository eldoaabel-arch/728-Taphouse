import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Drinks from "@/components/Drinks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />

      {/* Shared wood background wrapper */}
      <div className="relative">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/wood.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 z-0 bg-black/65" />
        <Menu />
        <Drinks />
      </div>

      <Contact />
      <Footer />
    </main>
  );
}