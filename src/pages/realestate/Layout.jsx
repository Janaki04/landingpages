import React from 'react';
import Navbar from './Navbar';
import Home from './Home';
import AboutUs from './AboutUs';
import ExploreCities from './ExploreCities';
import LatestProperty from './LatestProperty';
import AgentsAndTestimonials from './AgentsAndTestimonials';
import FooterWithCTA from './Footer';

function Layout() {
  return (
    <div className="relative bg-white font-sans">
      <Navbar />

      <main>
        <section id="hero">
          <Home />
        </section>

        <section id="about">
          <AboutUs />
        </section>

        <section id="cities">
          <ExploreCities />
        </section>

        <section id="properties">
          <LatestProperty />
        </section>

        <div id="agents">
          <AgentsAndTestimonials />
        </div>
      </main>

      <div id="contact">
        <FooterWithCTA />
      </div>
    </div>
  );
}

export default Layout;