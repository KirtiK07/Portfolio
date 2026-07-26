import { lazy, Suspense } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";

// Below-the-fold sections are code-split so the initial load is just the
// nav + hero + pipeline animation, not the whole page's worth of JS.
const About = lazy(() => import("./components/About"));
const Experience = lazy(() => import("./components/Experience"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

function SectionFallback() {
  return <div className="max-w-6xl mx-auto px-6 py-24 h-40" aria-hidden="true" />;
}

export default function App() {
  return (
    <div className="bg-ink text-text font-sans min-h-screen">
      <Nav />
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </Suspense>
    </div>
  );
}
