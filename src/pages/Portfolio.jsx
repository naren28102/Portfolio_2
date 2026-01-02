import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";


import Hero from "../sections/Hero";
import Skills from "../sections/Skills";
import TechStack from "../sections/TechStack";
import Resume from "../sections/Resume";
import Projects from "../sections/Projects";
import Contact from "../sections/Contact";

export default function Portfolio() {
  return (
    <div className="relative scroll-smooth">
      <CustomCursor />

      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="tech">
        <TechStack />
      </section>

      <section id="experience">
        <Resume />
      </section>

      <section id="project">
        <Projects />
      </section>
      <section id="contact">
        <Contact />
      </section>


      <Footer />
    </div>
  );
}
