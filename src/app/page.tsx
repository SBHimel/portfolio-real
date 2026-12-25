import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeroVisual from "@/components/HeroVisual";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import EducationLearning from "@/components/EducationLearning";
import Experience from "@/components/Experience";
import Blog from "@/components/Blog";
import BeyondCode from "@/components/BeyondCode";
import VideoResume from "@/components/VideoResume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GlowBackground from "@/components/GlowBackground";
import RainBackground from "@/components/RainBackground";
import RocketAnimation from "@/components/RocketAnimation";
import ScrollIndicator from "@/components/ScrollIndicator";
import Reveal from "@/components/Reveal";
import MobileLeftRail from "@/components/MobileLeftRail";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative bg-background overflow-x-clip">
      <GlowBackground />
      <RainBackground />
      <Navbar />
      <MobileLeftRail />

      {/* Left padding on mobile (<768px) reserves space for MobileLeftRail so it never covers content */}
      <div className="flex-1 flex flex-col pl-12 min-[410px]:pl-26 md:pl-0 relative z-10">
        <main className="flex-1">
          {/* 1. Hero Section */}
          <section
            id="home"
            className="relative overflow-hidden pt-24 pb-8 md:pt-28 md:pb-10 px-4 sm:px-6 lg:px-8"
          >
            <RocketAnimation />
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <Hero />
                <HeroVisual />
              </div>
              <ScrollIndicator />
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <About />
            </Reveal>
            <Reveal>
              <VideoResume />
            </Reveal>
            <Reveal>
              <Projects />
            </Reveal>
            <Reveal>
              <Skills />
            </Reveal>
            <Reveal>
              <EducationLearning />
            </Reveal>
            <Reveal>
              <Experience />
            </Reveal>
            <Reveal>
              <Blog />
            </Reveal>
            <Reveal>
              <BeyondCode />
            </Reveal>
            <Reveal>
              <Contact />
            </Reveal>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
