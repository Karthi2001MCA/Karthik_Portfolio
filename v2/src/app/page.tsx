import BootCurtain from "@/components/BootCurtain";
import FuturisticBackground from "@/components/FuturisticBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ExperienceEducation from "@/components/ExperienceEducation";
import Projects from "@/components/Projects";
import MLDemo from "@/components/MLDemo";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <BootCurtain />
      <FuturisticBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <MLDemo />
        <ExperienceEducation />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
