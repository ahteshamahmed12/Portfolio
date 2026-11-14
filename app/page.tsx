import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Product from "./components/Product";
import Projects from "./components/Projects";
import Certificate from "./components/Certificate";
import About from "./components/About";
import Contact from "./components/Contact";

/* Section order mirrors the header nav, so #product / #projects /
   #certificate / #about / #contact all resolve to a real section. */
const Page = () => (
  <div className="flex flex-col">
    <Hero />
    <Skills />
    <Product />
    <Projects />
    <Certificate />
    <About />
    <Contact />
  </div>
);

export default Page;
