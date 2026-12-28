import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import Camp from "./components/sections/Camp";
import Features from "./components/sections/Features";
import Guide from "./components/sections/Guide";
import Footer from "./components/sections/Footer";
import GetApp from "./components/sections/GetApp";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <Camp />
      <Features />
      <Guide />
      <GetApp />
      <Footer />
    </main>
  );
}
