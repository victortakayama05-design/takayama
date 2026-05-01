import React from 'react';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M9 11L12 14L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ProofSection() {
  return (
    <section className="proof-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Validierung</div>
          <h2 className="section-title">
            Warum dies Teil der <span className="gradient-text">High-Performance</span>-Routine sein sollte
          </h2>
        </motion.div>

        <motion.div
          className="proof-featured"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="proof-quote">
            "Als Fractional CTO für 3 Unternehmen gleichzeitig und Vater von zwei Kindern brauchte ich mehr
            als Kaffee und Disziplin. Das komplette Protokoll – Schlaf, Training und NAD⁺ – hat meine Fähigkeit
            verändert, an allen Fronten präsent und scharf zu sein. Es geht nicht darum, mehr Stunden zu arbeiten,
            es geht um Klarheit in den Stunden, die zählen."
          </p>
          <div>
            <div className="proof-name">Thomas M.</div>
            <div className="proof-role">Fractional CTO | 3 Startups Gleichzeitig</div>
          </div>
        </motion.div>

        <div className="proof-grid">
          {[
            {
              quote: '"Nach 8 Jahren, in denen ich das Unternehmen von 5 auf 150 Mitarbeiter skaliert habe, spürte ich, dass ich körperlich den Preis zahlte. Nach 6 Wochen war der Unterschied bei Energie und Schlafqualität real."',
              name: 'Katharina S.',
              role: 'CEO | B2B SaaS Scale-up',
            },
            {
              quote: '"Was mich überzeugt hat, war der Ansatz: nicht \'nimm das und alles ist gelöst\', sondern \'strukturiere dein Leben und nutze intelligente Supplementierung\'. EnduNAD⁺ ist seit 4 Monaten Teil meines Performance-Stacks."',
              name: 'Markus T.',
              role: 'Gründer | 2. Exit in Arbeit',
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <TiltCard className="proof-card">
                <p className="proof-quote">{t.quote}</p>
                <div className="proof-name">{t.name}</div>
                <div className="proof-role">{t.role}</div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="science-badge-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="science-badge-icon"><CheckIcon /></div>
          <p>
            Es gibt Hunderte von veröffentlichten wissenschaftlichen Studien, die NAD⁺, seine Vorstufen und
            ihre Auswirkungen auf Zellfunktion, Energie und Alterungsprozesse analysieren.{' '}
            <strong>EnduNAD⁺ verwendet Inhaltsstoffe mit solider wissenschaftlicher Grundlage.</strong>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
