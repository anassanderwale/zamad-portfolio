import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import BlueprintShowcase from './components/BlueprintShowcase';
import Tools from './components/Tools';
import Workflow from './components/Workflow';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';

export default function App() {
  return (
    <div className="noise relative min-h-screen bg-ink text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <BlueprintShowcase />
        <Tools />
        <Workflow />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
