import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";
import MouseGlow from "@/components/MouseGlow";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Skills from "@/components/sections/Skills";
import ExperienceSection from "@/components/sections/Experience";
import Timeline from "@/components/sections/Timeline";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <MouseGlow />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Stats />
        <Skills />
        <ExperienceSection />
        <Timeline />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}