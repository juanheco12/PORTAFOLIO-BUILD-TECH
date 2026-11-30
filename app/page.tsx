import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Stats from "@/components/Stats";
import SavingsCalculator from "@/components/SavingsCalculator";
import Projects from "@/components/Projects";
import MidCTA from "@/components/MidCTA";
import About from "@/components/About";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Packages from "@/components/Packages";
import WhyMe from "@/components/WhyMe";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import MobileCTA from "@/components/MobileCTA";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <TechStack />
      <ScrollReveal>
        <Stats />
      </ScrollReveal>
      <ScrollReveal>
        <SavingsCalculator />
      </ScrollReveal>
      <Projects />
      <ScrollReveal>
        <MidCTA />
      </ScrollReveal>
      <ScrollReveal>
        <About />
      </ScrollReveal>
      <ScrollReveal>
        <Process />
      </ScrollReveal>
      <ScrollReveal>
        <Services />
      </ScrollReveal>
      <ScrollReveal>
        <Packages />
      </ScrollReveal>
      <ScrollReveal>
        <WhyMe />
      </ScrollReveal>
      <ScrollReveal>
        <FAQ />
      </ScrollReveal>
      <ScrollReveal>
        <Contact />
      </ScrollReveal>
      <Footer />
      <MobileCTA />
    </main>
  );
}
