import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Technologies from "@/components/Technologies";
import Clients from "@/components/Clients";
import Team from "@/components/Team";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Benefits />
        <Process />
        <Projects />
        <Technologies />
        <Clients />
        <Team />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
