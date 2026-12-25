import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Results from "./components/Results";
import Testimonials from "./components/Testimonials";
import Coaching from "./components/Coaching";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // Choosing a program pre-selects it in the contact form.
  const [program, setProgram] = useState("");

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Results />
        <Testimonials />
        <Coaching onChoose={setProgram} />
        <About />
        <Contact program={program} onProgramChange={setProgram} />
      </main>
      <Footer />
    </>
  );
}
