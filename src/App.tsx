import { useState } from 'react';
import CinematicIntro from './components/CinematicIntro';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Features from './components/Features';
import Timeline from './components/Timeline';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import GitHubStats from './components/GitHubStats';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      {!introDone && <CinematicIntro onComplete={() => setIntroDone(true)} />}
      <Loader />
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Features />
        <Timeline />
        <Certifications />
        <Resume />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
