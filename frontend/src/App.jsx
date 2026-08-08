import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import VantaBackground from "./components/VantaBackground/VantaBackground";
import Cursor from "./components/Cursor/Cursor";


function App() {
  return (
    <div className="min-h-screen text-white">
      <VantaBackground />
      <Cursor />
      <div className="content-contrast-layer" aria-hidden="true" />
      <div className="app-content">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
