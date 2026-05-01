import React, { useState } from 'react';
import { motion } from 'framer-motion';

const faqs = [
  {
    q: 'Ersetzt EnduNAD⁺ die ärztliche Betreuung?',
    a: [
      'Nein. EnduNAD⁺ ist ein Nahrungsergänzungsmittel, kein Medikament. Es ersetzt keine Arztbesuche, Routineuntersuchungen oder verschriebene Behandlungen. Wenn Sie bestimmte Gesundheitszustände haben oder in Behandlung sind, konsultieren Sie Ihren Arzt, bevor Sie eine Supplementierung beginnen.',
    ],
  },
  {
    q: 'Wie schnell werde ich Ergebnisse bemerken?',
    a: [
      'Das variiert individuell. Viele Menschen berichten von spürbaren Verbesserungen bei Energie und Fokus innerhalb von 2-4 Wochen, wenn das Supplement mit den anderen Säulen des Protokolls (Schlaf, Bewegung, Ernährung) kombiniert wird.',
      'Andere brauchen 6-8 Wochen oder länger, um signifikante Unterschiede zu bemerken. Es ist keine Sofortlösung – es ist Unterstützung für zelluläre Prozesse, die Zeit zur Optimierung brauchen.',
    ],
  },
  {
    q: 'Kann ich EnduNAD⁺ nehmen, wenn ich bereits andere Supplemente verwende?',
    a: [
      'EnduNAD⁺ wurde entwickelt, um mit den meisten gängigen Supplementen kompatibel zu sein (Whey Protein, Kreatin, Vitamin D, Omega 3 etc.). Wenn Sie bereits Supplemente mit hohen Dosen von B-Vitaminen oder anderen NAD⁺-Vorstufen nehmen, konsultieren Sie einen Gesundheitsfachmann, um eine Überdosierung zu vermeiden.',
    ],
  },
  {
    q: 'Was ist der Unterschied zwischen EnduNAD⁺ und anderen NAD⁺-Supplementen?',
    a: [
      'EnduNAD⁺ kombiniert NAD⁺-Vorstufen (Vitamin B3, Tryptophan) mit einem strategischen Antioxidantien-Komplex (Resveratrol, EGCG, ALA) und Kofaktoren, die die zelluläre Energieproduktion optimieren.',
      'Es geht nicht nur darum, NAD⁺ zu erhöhen, sondern auch vor oxidativem Stress zu schützen, der typisch für Hochdruck-Executive-Routinen ist.',
    ],
  },
  {
    q: 'Muss ich das komplette Protokoll machen oder kann ich nur das Supplement nehmen?',
    a: [
      'Sie können nur das Supplement nehmen, aber die Ergebnisse werden deutlich besser sein, wenn Sie alle 3 Säulen integrieren (Schlaf/Stress, Bewegung/Energie, Supplementierung).',
      'EnduNAD⁺ ist wie hochwertiger Kraftstoff. Er funktioniert besser in einem gut gewarteten Motor als in einem vernachlässigten.',
    ],
  },
  {
    q: 'Gibt es Nebenwirkungen?',
    a: [
      'EnduNAD⁺ ist mit Inhaltsstoffen formuliert, die bei empfohlener Dosierung als sicher gelten. Einige Menschen können leichte Magen-Darm-Beschwerden zu Beginn erleben, besonders wenn es auf nüchternen Magen eingenommen wird.',
      'Wir empfehlen die Einnahme mit Nahrung. Bei Nebenwirkungen beenden Sie die Einnahme und konsultieren Sie einen Arzt.',
    ],
  },
  {
    q: 'Wie lange sollte ich es verwenden? Für immer?',
    a: [
      'Eine "ewige" Nutzung ist nicht notwendig. Viele Führungskräfte nutzen EnduNAD⁺ in Zyklen – besonders in Phasen hoher Anforderungen (Fundraising, Launches, Expansion) – und machen dann Pausen zur Neubewertung.',
      'Wir empfehlen einen minimalen Zyklus von 3-6 Monaten, um die echte Wirkung zu bewerten.',
    ],
  },
];

const ChevronDown = () => (
  <svg className="faq-chevron" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function FAQSection() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Fragen</div>
          <h2 className="section-title">
            Häufig gestellte <span className="gradient-text">Fragen</span>
          </h2>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className={`faq-item${open === i ? ' open' : ''}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <button className="faq-btn" onClick={() => setOpen(open === i ? null : i)}>
                <span>{faq.q}</span>
                <ChevronDown />
              </button>
              <div className="faq-body">
                {faq.a.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
