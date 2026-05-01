import React from 'react';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

const benefits = [
  {
    emoji: '⚡',
    title: 'Anhaltende Energie',
    desc: 'Mehr Energie über den Tag verteilt, weniger Nachmittagstief und geringere Abhängigkeit von Koffein, um das Tempo zu halten.',
  },
  {
    emoji: '🧠',
    title: 'Mentale Klarheit',
    desc: 'Besserer Fokus für wichtige Entscheidungen, komplexe Verhandlungen und schwierige Gespräche, die die Zukunft des Unternehmens bestimmen.',
  },
  {
    emoji: '🔄',
    title: 'Optimierte Erholung',
    desc: 'Unterstützung der natürlichen zellulären Erholungsprozesse, die dem Körper helfen, mit dem Stress intensiver Arbeitszyklen umzugehen.',
  },
  {
    emoji: '🎯',
    title: 'Konstante Leistung',
    desc: 'Weniger Schwankungen in der Leistungsfähigkeit. Mehr Tage auf Höchstniveau, weniger Tage im Überlebensmodus.',
  },
  {
    emoji: '⏳',
    title: 'Langfristige Perspektive',
    desc: 'Das Gefühl, in Langlebigkeit und Zellgesundheit zu investieren, nicht nur in Quartalsergebnisse. Das Spiel ist lang.',
  },
  {
    emoji: '🛡️',
    title: 'Antioxidativer Schutz',
    desc: 'Unterstützung gegen oxidativen Stress durch Hochdruckroutinen, unregelmäßigen Schlaf und ständige kritische Entscheidungen.',
  },
];

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="benefits-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Ergebnisse</div>
          <h2 className="section-title">
            Was Sie erwarten können, wenn Sie das{' '}
            <span className="gradient-text">Protokoll</span> integrieren
          </h2>
          <p className="section-subtitle">
            Vorteile, die auf die Realität von Führungskräften und Gründern zugeschnitten sind
          </p>
        </motion.div>

        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
            >
              <TiltCard className="benefit-card">
                <span className="benefit-emoji">{b.emoji}</span>
                <h3 className="benefit-title">{b.title}</h3>
                <p className="benefit-desc">{b.desc}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="benefits-disclaimer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>
            <strong>Realistische Erwartungen:</strong> Ergebnisse variieren individuell. Viele Menschen berichten
            von spürbaren Unterschieden in Energie und Fokus innerhalb von 2-4 Wochen, wenn das Protokoll mit den anderen
            Säulen kombiniert wird. Es ist keine Magie, es ist Biologie.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
