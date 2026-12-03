import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { profile } from "./data";

const Stars = lazy(() => import("./components/Stars"));

export default function App() {
  return (
    <div className="relative z-0 overflow-x-hidden">
      <Suspense fallback={null}><Stars /></Suspense>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-white/5 py-8 text-center text-sm text-muted px-5">
        © {new Date().getFullYear()} {profile.name} · Built with React, Three.js & Framer Motion
      </footer>
    </div>
  );
}
