import React from 'react';
import { motion } from 'framer-motion';

const IMG_BASE = 'https://performance-de.elitevitalityhub.com/wp-content/themes/endunad-theme-de/images';

const CheckCircle = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M7 10L9 12L13 8M19 10C19 14.9706 14.9706 19 10 19C5.02944 19 1 14.9706 1 10C1 5.02944 5.02944 1 10 1C14.9706 1 19 5.02944 19 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const highlights = [
  '60 mg EGCG pro Tagesdosis',
  'Wissenschaftlich validierte NAD⁺-Vorstufen',
  'Premium Antioxidantien-Komplex',
  '60 Kapseln | Vorrat für 1-2 Monate',
];

export default function ProductSection() {
  return (
    <section className="product-section">
      <div className="container">
        <div className="product-layout">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="product-main-wrap">
              <div className="product-main-glow" />
              <motion.img
                src={`${IMG_BASE}/product-3.png`}
                alt="EnduNAD+ Komplettes Produkt"
                className="product-main-img"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <div className="product-thumbs">
              <img src={`${IMG_BASE}/product-4.png`} alt="EnduNAD+ Kapseln" className="product-thumb" />
              <img src={`${IMG_BASE}/product-5.png`} alt="EnduNAD+ Verpackung" className="product-thumb" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="product-tag">NAD⁺ Level Support</div>
            <div className="product-name">EnduNAD<sup style={{ fontSize: '28px' }}>+</sup></div>
            <p className="product-tagline">Nahrungsergänzungsmittel | 60 Kapseln</p>

            <div className="product-highlights">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  className="highlight-row"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <CheckCircle />
                  {h}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
