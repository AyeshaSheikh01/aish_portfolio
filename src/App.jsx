import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import Journey from './sections/Journey.jsx';
import Contact from './sections/Contact.jsx';
import { NAV_LINKS } from './data/site.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { useTheme } from './hooks/useTheme.js';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);

  const sectionIds = useMemo(() => NAV_LINKS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-on)]"
        >
          Skip to main content
        </a>

        <ScrollProgress />

        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content">
          <Hero />
          <About />
          <Projects onSelectProject={setSelectedProject} />
          <Skills />
          <Journey />
          <Contact />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
