import React from 'react';
import { motion } from 'framer-motion';

const OFFER_URL = 'https://nplink.net/8d72ob0g';

const steps = [
  {
    n: '1',
    title: 'Sichern Sie die Supplementierung',
    desc: 'Der erste Schritt ist die Sicherstellung der Supplementierungskomponente. Wir empfehlen, mit mindestens 3 Flaschen für ein konsistentes Bewertungsfenster zu beginnen.',
  },
  {
    n: '2',
    title: 'Implementieren Sie die anderen Säulen',
    desc: 'EnduNAD⁺ funktioniert am besten in Kombination mit den Säulen Schlaf/Stress und Bewegung/Energie. Es ersetzt keine strukturierte Routine.',
  },
  {
    n: '3',
    title: 'Überwachen und Anpassen',
    desc: 'Verfolgen Sie subjektive Metriken (Energie, Fokus, Schlafqualität) und objektive (Trainingsleistung, Produktivität). Passen Sie nach Bedarf an.',
  },
];

const ChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M3 10H21" stroke="currentColor" strokeWidth="2" />
    <path d="M7 15H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
    <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function OfferSection() {
  return (
    <section id="oferta" className="offer-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Starten</div>
          <h2 className="section-title">
            So testen Sie das Protokoll in den nächsten{' '}
            <span className="gradient-text">4-12 Wochen</span>
          </h2>
          <p className="section-subtitle">
            Das Minimum an Zeit, um echte Auswirkungen auf Ihre Routine zu bewerten
          </p>
        </motion.div>

        <div className="offer-layout">
          <motion.div
            className="offer-steps"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {steps.map((s, i) => (
              <div className="step" key={i}>
                <div className="step-num">{s.n}</div>
                <div className="step-body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="packages"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="pkg">
              <div className="pkg-label">Erster Test</div>
              <div className="pkg-title">3 Flaschen</div>
              <p className="pkg-desc">3-6 Monate Zeitfenster zur Bewertung der ersten Auswirkungen. Ideal zum Starten.</p>
              <a href={OFFER_URL} target="_blank" rel="noopener noreferrer" className="pkg-cta">
                <span>Mit 3 Flaschen Starten</span>
                <ChevronRight />
              </a>
            </div>

            <div className="pkg pkg-recommended">
              <div className="pkg-badge">Empfohlen</div>
              <div className="pkg-label">Komplettes Protokoll</div>
              <div className="pkg-title">6 Flaschen</div>
              <p className="pkg-desc">Kompletter 6-12 Monate Zyklus. Ermöglicht Anpassungen und tiefgehende Ergebnisbewertung.</p>
              <a href={OFFER_URL} target="_blank" rel="noopener noreferrer" className="pkg-cta">
                <span>Komplettes Protokoll Starten</span>
                <ChevronRight />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="guarantees"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="guarantee"><ShieldIcon /> Originalprodukt mit Garantie</div>
          <div className="guarantee"><CardIcon /> Sichere Zahlung</div>
          <div className="guarantee"><ClockIcon /> Schneller und verfolgbarer Versand</div>
        </motion.div>
      </div>
    </section>
  );
}
