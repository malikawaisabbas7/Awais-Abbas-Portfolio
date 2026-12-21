import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import WhatICanDo from "@/components/WhatICanDo";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import GithubStats from "@/components/GithubStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechMarquee />
        <About />
        <WhatICanDo />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <GithubStats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
