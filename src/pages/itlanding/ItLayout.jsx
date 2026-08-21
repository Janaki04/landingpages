import React from 'react';
import Navbar from './Navbar';
import HeroShowcaseSection from './HeroShowcaseSection';
import SolutionsFeaturesSection from './SolutionsFeaturesSection';
import CaseStudiesSection from './CaseStudiesSection';
import CustomerTestimonialsSection from './CustomerTestimonialsSection';
import CTAAndFooterSection from './CTAAndFooterSection';

export default function ItLayout() {
  return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          <section id="home"><HeroShowcaseSection /></section>
          <section id="features"><SolutionsFeaturesSection /></section>
          <section id="works"><CaseStudiesSection /></section>
          <section id="testimonials"><CustomerTestimonialsSection /></section>
          <section id="contact"><CTAAndFooterSection /></section>
        </main>
      </div>
  );
}