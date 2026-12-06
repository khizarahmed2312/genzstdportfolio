import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExpertiseSection from './components/ExpertiseSection';
import ServicesSection from './components/ServicesSection';
import IndustriesSection from './components/IndustriesSection';
import PortfolioSection from './components/PortfolioSection';
import VideoShowcaseSection from './components/VideoShowcaseSection';
import ProcessSection from './components/ProcessSection';
import WhyChooseSection from './components/WhyChooseSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';

export default function App() {
  const [selectedService, setSelectedService] = useState('Web Development');

  return (
    <div className="min-h-screen bg-[#F8F5E6] text-[#162336]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ServicesSection onSelectService={setSelectedService} />
        <IndustriesSection />
        <PortfolioSection onSelectService={setSelectedService} />
        <VideoShowcaseSection onSelectService={setSelectedService} />
        <ProcessSection />
        <WhyChooseSection />
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
