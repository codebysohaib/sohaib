import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Counter from '@/components/Counter';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />

        <section className="stats-section" aria-label="Highlights">
          <div className="container stats-grid">
            <div className="stat-item reveal stagger-1">
              <Counter target={6} />
              <p className="stat-label">products shipped</p>
            </div>
            <div className="stat-item reveal stagger-2">
              <Counter target={2} />
              <p className="stat-label">platforms: web and Android</p>
            </div>
            <div className="stat-item reveal stagger-3">
              <Counter target={100} suffix="%" />
              <p className="stat-label">care in the details</p>
            </div>
          </div>
        </section>

        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
