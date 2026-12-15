import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Architecture from "./components/Architecture";
import Marquee from "./components/Marquee";
import Experience from "./components/Experience";
import Product from "./components/Product";
import Projects from "./components/Projects";
import Certificate from "./components/Certificate";
import About from "./components/About";
import Contact from "./components/Contact";

/* Section order mirrors the header nav, so #experience / #product /
   #projects / #certificate / #about / #contact all resolve to a real section. */
const Page = () => (
  <div className="flex flex-col">
    <Hero />
    <Marquee />
    <Skills />
    <Architecture />
    <Experience />
    <Product />
    <Projects />
    <Certificate />
    <About />
    <Contact />
  </div>
);

export default Page;
