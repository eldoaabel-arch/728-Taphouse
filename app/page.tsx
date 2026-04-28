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
      <Menu />
      <Drinks />
      <Contact />
      <Footer />
    </main>
  );
}