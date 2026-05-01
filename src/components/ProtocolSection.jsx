import React from 'react';
import { motion } from 'framer-motion';

const pillars = [
  {
    num: '01',
    title: 'Schlaf & Stressmanagement',
    items: [
      'Abschaltroutine: 60-Minuten-Protokoll vor dem Schlaf',
      'Schlafhygiene: Temperatur, Licht, konsistentes Timing',
      'Terminlimits: nicht verhandelbare Erholungsblöcke',
      'Nervensystem-Regulierung: Atmung, angewandte Achtsamkeit',
    ],
    highlighted: false,
  },
  {
    num: '02',
    title: 'Bewegung & Energie',
    items: [
      'Minimal effektives Training: 20-30 Min. hohe Intensität, 3-4x/Woche',
      'Natürliches Licht: 10-15 Minuten Morgenprotokoll',
      'Strategische Ernährung: Nährstoff-Timing für stabile Energie',
      'Intelligente Hydration: Elektrolyte, nicht nur Wasser',
    ],
    highlighted: false,
  },
  {
    num: '03',
    title: 'Intelligente Supplementierung',
    items: [
      'Fokus auf zelluläre Energie: Unterstützung der NAD⁺-Spiegel',
      'Kognitive Leistung: Klarheit und anhaltender Fokus',
      'Strategische Antioxidantien: Schutz vor oxidativem Stress',
      'Aktive Langlebigkeit: Investition in die Zellfunktion',
    ],
    highlighted: true,
    badge: 'Hier kommt EnduNAD⁺ ins Spiel',
  },
];

export default function ProtocolSection() {
  return (
    <section id="protocolo" className="protocol-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Die Lösung</div>
          <h2 className="section-title">
            Das Protokoll in <span className="gradient-text">3 Säulen</span>
          </h2>
          <p className="section-subtitle">
            Ein vollständiges Framework für Führungskräfte, die Leistung ohne Kompromisse bei der Langlebigkeit wollen
          </p>
        </motion.div>

        <div className="protocol-pillars">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              className={`pillar${p.highlighted ? ' pillar-highlighted' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: p.highlighted ? -8 : 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="pillar-number">{p.num}</div>
              <h3 className="pillar-title">{p.title}</h3>
              <ul className="pillar-list">
                {p.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
              {p.badge && <div className="pillar-badge">{p.badge}</div>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
