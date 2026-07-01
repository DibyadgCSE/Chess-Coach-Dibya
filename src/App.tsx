import { MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import StudentSuccess from "./components/StudentSuccess";
import Testimonials from "./components/Testimonials";
import Coaching from "./components/Coaching";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import { whatsappLink } from "./data/site";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <StudentSuccess />
        <Testimonials />
        <Coaching />
        <FinalCTA />
      </main>
      <Footer />

      {/* Floating WhatsApp action — mobile only, always within thumb's reach */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message me on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-forest text-ivory shadow-[0_12px_30px_-8px_rgba(27,58,47,0.7)] transition-transform duration-300 hover:scale-105 md:hidden"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
