import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Opportunity } from "@/components/sections/Opportunity";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Stats } from "@/components/sections/Stats";
import { TechLogoLoop } from "@/components/sections/TechLogoLoop";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Hero />
        <TechLogoLoop />
        <Stats />
        <FeaturedProjects />
        <Services />
        <About />
        <Skills />
        <Process />
        <Opportunity />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
