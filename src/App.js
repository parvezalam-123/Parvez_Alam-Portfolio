import React, { Suspense, lazy } from 'react';
import './index.css';
import ParticleBackground from './components/3D/ParticleBackground';
import { useTheme } from './Context API/ThemeContext';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import SkipToContent from './components/SkipToContent/SkipToContent';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Lazy load components
const Hero = lazy(() => import('./components/Hero/Hero'));
const About = lazy(() => import('./components/About/About'));
const Education = lazy(() => import('./components/Education/Education'));
const Skills = lazy(() => import('./components/Skills/Skills'));
const Projects = lazy(() => import('./components/Projects/Projects'));
const Contact = lazy(() => import('./components/Contact/Contact'));
const Navbar = lazy(() => import('./components/Navigation/Navbar'));
const Footer = lazy(() => import('./Components/Footer/Footer'));
const NotFound = lazy(() => import('./components/NotFound/NotFound'));

/**
 * Enhanced Loading component
 */
const Loading = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'var(--bg-primary)',
    flexDirection: 'column',
    gap: '1rem',
  }}>
    <div style={{
      width: '60px',
      height: '60px',
      border: '4px solid rgba(0, 245, 255, 0.2)',
      borderTop: '4px solid var(--accent-cyan)',
      borderRadius: '50%',
      animation: 'rotate 1s linear infinite',
    }}></div>
    <p style={{
      color: 'var(--text-secondary)',
      fontSize: '1rem',
      fontWeight: '500',
    }}>Loading...</p>
  </div>
);

/**
 * Home page component
 */
const HomePage = () => (
  <>
    <Hero />
    <About />
    <Education />
    <Skills />
    <Projects />
    <Contact />
  </>
);

/**
 * Main App Component - New Modern 3D Portfolio
 */
function App() {
  const [theme] = useTheme();

  return (
    <ErrorBoundary>
      <Router>
        <div className="app" data-theme={theme}>
          {/* Skip to Content Link for Accessibility */}
          <SkipToContent />

          {/* 3D Particle Background */}
          <ParticleBackground />

          {/* Navigation */}
          <Suspense fallback={<Loading />}>
            <Navbar />
          </Suspense>

          {/* Main Content */}
          <main id="main-content">
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>

          {/* Footer */}
          <Suspense fallback={<Loading />}>
            <Footer />
          </Suspense>

          {/* Scroll To Top Button */}
          <ScrollToTop />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
