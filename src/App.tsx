import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio, type PortfolioFilter } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import type { ServiceDiscipline } from './data/projects';

export function App() {
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('All');

  const handleSelectServiceProjects = (discipline: ServiceDiscipline) => {
    setPortfolioFilter(discipline);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F3ED] text-[#171917]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:bg-[#263027] focus:text-[#F5F3ED] font-mono-tech text-xs uppercase tracking-widest"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Services onSelectServiceProjects={handleSelectServiceProjects} />
          <Portfolio
            activeFilter={portfolioFilter}
            onFilterChange={setPortfolioFilter}
          />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
