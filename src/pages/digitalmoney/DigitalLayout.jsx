import React from 'react';
import HeroLandingPage from './Hero';
import PlatformFeaturesSection from './PlatformFeaturesSection';
import PricingFeaturesSection from './PricingFeaturesSection';
import ClientTestimonialsSection from './ClientTestimonialsSection';
import FooterAndCTASection from './FooterAndCTASection';

function DigitalLayout() {
  return (
    <div className="scroll-smooth bg-white">
      <section id="home" aria-label="Hero Section">
        <HeroLandingPage />
      </section>

      <section id="services" aria-label="Services & Platform Features">
        <PlatformFeaturesSection />
      </section>

      <section id="pricing" aria-label="Pricing Plans">
        <PricingFeaturesSection />
      </section>

      <section id="testimonials" aria-label="Client Testimonials">
        <ClientTestimonialsSection />
      </section>

      <section id="footer" aria-label="Footer and CTA">
        <FooterAndCTASection />
      </section>
    </div>
  );
}

export default DigitalLayout;