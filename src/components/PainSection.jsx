import React from 'react';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

const pains = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
        <path d="M16 8V16L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: '12-14 Stunden Tage',
    desc: 'Meetings, Vorstand, Finanzierungsrunden und Krisen verlängern den Tag weit über das Geplante hinaus. Die Uhr hört nicht auf – und Sie auch nicht.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M8 16C8 16 11 10 16 10C21 10 24 16 24 16C24 16 21 22 16 22C11 22 8 16 8 16Z" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    title: 'Fragmentierter Schlaf',
    desc: 'Zu viel Kaffee, Energie die nach 17 Uhr abstürzt. Koffein löst das Problem nicht mehr – es verschiebt nur den Zusammenbruch.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L16 28M16 4L20 8M16 4L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 16C6 16 8 12 16 12C24 12 26 16 26 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Der Körper hält nicht Schritt',
    desc: 'Die echte Sorge, dass in 5-10 Jahren der Körper dem Wachstum nicht mehr standhalten kann, das das Unternehmen verlangt.',
  },
];

export default function PainSection() {
  return (
    <section className="pain-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Die Herausforderung</div>
          <h2 className="section-title">
            Die unsichtbaren Kosten des <span className="gradient-text">10x</span>-Modus
          </h2>
          <p className="section-subtitle">
            Die Realität für alle, die Unternehmen mit exponentiellem Wachstum aufbauen
          </p>
        </motion.div>

        <div className="pain-grid">
          {pains.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <TiltCard className="pain-card">
                <div className="pain-icon">{p.icon}</div>
                <h3 className="pain-title">{p.title}</h3>
                <p className="pain-desc">{p.desc}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pain-callout"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>
            <strong>Die unbequeme Wahrheit:</strong> Man kann kein Unternehmen skalieren mit einem Körper im Überlebensmodus.
            Nachhaltige Höchstleistung erfordert ein Protokoll, nicht nur Willenskraft.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
