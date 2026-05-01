import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PainSection from './components/PainSection';
import ProtocolSection from './components/ProtocolSection';
import ScienceSection from './components/ScienceSection';
import BenefitsSection from './components/BenefitsSection';
import ProofSection from './components/ProofSection';
import ProductSection from './components/ProductSection';
import OfferSection from './components/OfferSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import './index.css';

export default function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <PainSection />
      <ProtocolSection />
      <ScienceSection />
      <BenefitsSection />
      <ProofSection />
      <ProductSection />
      <OfferSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
