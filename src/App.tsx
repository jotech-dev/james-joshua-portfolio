
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import About from './sections/About';
import Expertise from './sections/Expertise';
import Orbit from './sections/Orbit';
import Projects from './sections/Projects';
import Journey from './sections/Journey';
import Contact from './sections/Contact';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Expertise />
        <Orbit />
        <Projects />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
