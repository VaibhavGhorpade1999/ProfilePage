import { lazy, Suspense } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ScrollProgress from './components/ScrollProgress';
import FluidBackground from './components/FluidBackground';

const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Awards = lazy(() => import('./components/Awards'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  return (
    <>
      <FluidBackground />
      <ScrollProgress />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <Suspense fallback={null}>
          <Experience />
          <Projects />
          <Skills />
          <Awards />
          <Contact />
        </Suspense>
      </main>
    </>
  );
}

export default App;
