import React from 'react';
import { motion } from 'framer-motion';

const IMG_BASE = 'https://performance-de.elitevitalityhub.com/wp-content/themes/endunad-theme-de/images';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-lines" />
      </div>

      <div className="container">
        {/* Text side */}
        <div>
          <motion.div className="hero-badge" {...fadeUp(0.1)}>
            <span>⚡</span> Executive Performance Protokoll
          </motion.div>

          <motion.h1 className="hero-title" {...fadeUp(0.2)}>
            Höchstleistung<br />
            <span className="gradient-text">Ohne Burnout</span>
          </motion.h1>

          <motion.p className="hero-subtitle" {...fadeUp(0.3)}>
            Wie Sie mentale Klarheit, stabile Energie und Langlebigkeit in Hochdruckphasen bewahren –
            durch intelligente Routinen, strategischen Schlaf und zelluläre NAD⁺-Unterstützung.
          </motion.p>

          <motion.div className="hero-cta-group" {...fadeUp(0.4)}>
            <a href="#protocolo" className="cta-primary">
              Protokoll Entdecken
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#ciencia" className="cta-secondary">Die Wissenschaft Verstehen</a>
          </motion.div>

          <motion.div className="hero-stats" {...fadeUp(0.5)}>
            <div>
              <div className="stat-number">60 mg</div>
              <div className="stat-label">EGCG pro Dosis</div>
            </div>
            <div>
              <div className="stat-number">60</div>
              <div className="stat-label">Kapseln</div>
            </div>
            <div>
              <div className="stat-number">100%</div>
              <div className="stat-label">NAD⁺ Support</div>
            </div>
          </motion.div>
        </div>

        {/* 3D Product visual */}
        <div className="hero-visual">
          <div className="product-3d-scene">
            <div className="product-glow-ring" />

            <motion.div
              className="product-img-3d"
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img src={`${IMG_BASE}/product-1.png`} alt="EnduNAD+" />
            </motion.div>

            <motion.div
              className="float-badge badge-energy"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <span className="dot" /> Zelluläre Energie
            </motion.div>

            <motion.div
              className="float-badge badge-focus"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <span className="dot" /> Mentaler Fokus
            </motion.div>

            <motion.div
              className="float-badge badge-longevity"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              <span className="dot" /> Langlebigkeit
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
