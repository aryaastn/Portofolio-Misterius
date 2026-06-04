import Navbar from "./components/Navbar";
import HeroGeometric from "./components/HeroGeometric";
import Stats from "./components/Stats";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-black text-white overflow-hidden">

      <Navbar />
      <HeroGeometric />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

    </div>
  );
}

export default App;