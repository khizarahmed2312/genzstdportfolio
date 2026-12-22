import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandMarquee from './components/BrandMarquee';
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
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [selectedService, setSelectedService] = useState('Web Development');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFF] text-[#120D2B]">
        <Navbar />
        <main>
          <HeroSection />
          <BrandMarquee />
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
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}
