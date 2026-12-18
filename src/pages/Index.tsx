import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import AcademicJourney from "@/components/AcademicJourney";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <AcademicJourney />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
};

export default Index;
