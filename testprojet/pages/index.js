import React from 'react';
import Hero from '../components/hero';
import About from '../components/about';
import Education from '../components/education';
import Experience from '../components/experience';
import Projects from '../components/projects';
import TechnicalWatch from '../components/technicalwatch';
import Skills from '../components/skills';
import Contact from '../components/contact';

export default function HomePage() {
  return (
    <div>
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <TechnicalWatch />
      <Skills />
      <Contact />
    </div>
  );
}