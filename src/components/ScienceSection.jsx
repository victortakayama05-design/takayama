import React from 'react';
import { motion } from 'framer-motion';

const IMG_BASE = 'https://performance-de.elitevitalityhub.com/wp-content/themes/endunad-theme-de/images';

const ingredients = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: 'NAD⁺-Vorstufen',
    desc: 'Vitamin B3 (Niacin) und Tryptophan zur Unterstützung der zellulären NAD⁺-Spiegel',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Starke Antioxidantien',
    desc: 'Resveratrol, Grüntee (EGCG), Alpha-Liponsäure zum Schutz vor oxidativem Stress',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C12 2 8 6 8 12C8 16 10 18 12 18C14 18 16 16 16 12C16 6 12 2 12 2Z" stroke="currentColor" strokeWidth="2" />
        <path d="M12 18C12 18 16 14 16 12" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    title: 'Mitochondriale Unterstützung',
    desc: 'B-Komplex + Kofaktoren zur Optimierung der zellulären Energieproduktion',
  },
];

export default function ScienceSection() {
  return (
    <section id="ciencia" className="science-section">
      <div className="container">
        <div className="science-layout">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-tag">Die Wissenschaft</div>
            <h2 className="section-title">
              Warum NAD⁺ zum Molekül der{' '}
              <span className="gradient-text">Langlebigkeit</span> wurde
            </h2>
            <p className="science-desc">
              <strong>NAD⁺ (Nicotinamid-Adenin-Dinukleotid)</strong> ist ein grundlegendes Coenzym in
              allen lebenden Zellen, essentiell für die zelluläre Energieproduktion und DNA-Reparaturprozesse.
            </p>
            <p className="science-desc">
              Mit dem Altern und chronischem Stress sinken die NAD⁺-Spiegel natürlich und beeinträchtigen
              direkt die Fähigkeit des Körpers, Energie zu produzieren, sich zu erholen und kognitive
              Höchstleistungen aufrechtzuerhalten.
            </p>
            <p className="science-desc">
              <strong>EnduNAD⁺</strong> wurde entwickelt, um die NAD⁺-Spiegel durch wissenschaftlich
              validierte Vorstufen strategisch zu unterstützen.
            </p>
          </motion.div>

          <motion.div
            className="science-visual"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="science-glow" />
            <motion.img
              src={`${IMG_BASE}/product-2.png`}
              alt="EnduNAD+ Produkt"
              className="science-img"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="formula-title">Was ist in EnduNAD⁺</h3>
          <div className="formula-grid">
            {ingredients.map((item, i) => (
              <motion.div
                key={i}
                className="formula-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="formula-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="formula-note">
            <p>
              <strong>Wichtig:</strong> EnduNAD⁺ ersetzt keine gesunden Gewohnheiten oder ärztliche Betreuung.
              Es ist ein Unterstützungstool für alle, die sich bereits zu Leistung und Langlebigkeit verpflichtet haben.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
