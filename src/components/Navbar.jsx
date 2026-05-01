import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.nav
      className={`navbar${scrolled ? ' scrolled' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="container">
        <div className="nav-content">
          <a href="#" className="nav-logo">
            Endu<span className="highlight">NAD</span><sup style={{ fontSize: '14px' }}>+</sup>
          </a>
          <div className="nav-links">
            <a href="#protocolo" className="nav-link">Das Protokoll</a>
            <a href="#beneficios" className="nav-link">Vorteile</a>
            <a href="#faq" className="nav-link">FAQ</a>
            <a href="#oferta" className="nav-cta">Jetzt Starten</a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
