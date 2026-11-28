import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Work from "@/components/Work";
import Figures from "@/components/Figures";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <div id="top" />
      <Hero />
      <main>
        <Intro />
        <Work />
        <Figures />
        <About />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
