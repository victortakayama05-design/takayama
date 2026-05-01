import React from 'react';
import { motion } from 'framer-motion';

const OFFER_URL = 'https://nplink.net/8d72ob0g';

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Footer() {
  return (
    <>
      {/* Final CTA */}
      <section className="final-cta">
        <div className="final-cta-glow" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.h2
            className="final-cta-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Bereit, in den nächsten<br />
            <span className="gradient-text">10-20 Jahren</span> auf Höchstniveau zu arbeiten?
          </motion.h2>

          <motion.p
            className="final-cta-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Der Unterschied zwischen Führungskräften, die nachhaltige Höchstleistung erbringen, und denen, die schnell
            ausbrennen, ist weder Talent noch Willenskraft. Es ist das Protokoll.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a href={OFFER_URL} target="_blank" rel="noopener noreferrer" className="cta-primary large">
              Mein High-Performance-Protokoll Starten
              <ArrowRight />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-layout">
            <div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', fontWeight: 800 }}>
                Endu<span style={{ color: 'var(--primary)' }}>NAD</span><sup style={{ fontSize: '12px' }}>+</sup>
              </div>
              <p className="footer-tagline">NAD⁺ Level Support für Höchstleistung</p>
            </div>
            <div>
              <p className="footer-disclaimer">
                <strong>Wichtiger Hinweis:</strong> EnduNAD⁺ ist ein Nahrungsergänzungsmittel. Es ist kein Medikament.
                Es ist nicht dazu bestimmt, Krankheiten zu diagnostizieren, zu behandeln, zu heilen oder zu verhindern.
                Konsultieren Sie einen Arzt oder Ernährungsberater, bevor Sie eine Supplementierung beginnen.
                Ergebnisse können individuell variieren. Außerhalb der Reichweite von Kindern aufbewahren.
              </p>
            </div>
          </div>
          <p className="footer-copy">© 2026 EnduNAD⁺. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </>
  );
}
