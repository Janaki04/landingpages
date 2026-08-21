import React, { useState } from 'react';
import { ArrowRight, X, ExternalLink, Sparkles, Smartphone, Monitor } from 'lucide-react';
import image1 from "../../assets/it3.png"
import image2 from "../../assets/it4.png"
import image3 from "../../assets/it5.png"
import { image } from 'framer-motion/client';

const caseStudies = [
  {
    id: 'food-delivery',
    title: 'Food Delivery App',
    category: 'Mobile Application',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.',
    tag: 'iOS / Android',
    image: image1,
    stats: { users: '250K+', rating: '4.9★', growth: '+140%' },
    tech: ['React Native', 'Node.js', 'GraphQL', 'Tailwind']
  },
  {
    id: 'ecommerce-app',
    title: 'E-Commerce App',
    category: 'Watch & Luxury Retail',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.',
    tag: 'E-Commerce',
    image: image2,
    stats: { revenue: '$1.8M', conversion: '4.2%', aov: '$320' },
    tech: ['Next.js', 'Shopify Plus', 'Tailwind', 'Stripe']
  },
  {
    id: 'car-rental',
    title: 'Car Rental App',
    category: 'Automotive & Booking',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.',
    tag: 'Product Design',
    image: image3,
    stats: { bookings: '45K+', cities: '18+', retention: '72%' },
    tech: ['Flutter', 'Firebase', 'Mapbox', 'Stripe']
  },
  {
    id: 'agency-landing',
    title: 'Agency Landing Page',
    category: 'SaaS & Web Platform',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.',
    tag: 'Web Platform',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    stats: { leads: '+320%', bounceRate: '24%', pagespeed: '99' },
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vercel']
  }
];

export default function CaseStudiesSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? caseStudies
    : caseStudies.filter(p => p.tag.toLowerCase().includes(activeFilter.toLowerCase()) || p.category.toLowerCase().includes(activeFilter.toLowerCase()));

  return (
    <section className="py-24 px-6 sm:px-10 lg:px-16 bg-white font-raleway text-[#172b4d] relative selection:bg-[#008ba8]/20 selection:text-[#008ba8]">
      <div className="max-w-7xl mx-auto space-y-16">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 text-left">
            <span className="text-xs sm:text-sm font-bold tracking-wider text-[#008ba8] uppercase">
              OUR WORK
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#152338] tracking-tight leading-tight">
              Case studies are <br className="hidden sm:inline" />
              conducted by our team
            </h2>
          </div>

          <a
            href="#explore-all"
            onClick={(e) => {
              e.preventDefault();
              alert('Redirecting to full case study archive...');
            }}
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-700 hover:text-[#008ba8] transition-colors group cursor-pointer self-start md:self-end pb-1"
          >
            <span>Explore all projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-gray-600 group-hover:text-[#008ba8]" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 xl:gap-14">

          <div
            onClick={() => setSelectedProject(caseStudies[0])}
            className="space-y-6 group cursor-pointer text-left"
          >
            <div className="w-full aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-[#ebf8fc] via-[#e2f3f9] to-[#d6edf6] p-6 sm:p-8 flex items-center justify-center gap-4 overflow-hidden relative shadow-sm group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
              
             <img src={image1} alt="Food Delivery App" className="w-full h-full object-cover object-center"/>

            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-[#152338] group-hover:text-[#008ba8] transition-colors">
                Food Delivery App
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md font-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.
              </p>
            </div>
          </div>

          <div
            onClick={() => setSelectedProject(caseStudies[1])}
            className="space-y-6 group cursor-pointer text-left"
          >
            <div className="w-full aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-[#ebf8fc] via-[#e2f3f9] to-[#d6edf6] p-6 sm:p-8 flex items-center justify-center gap-3 overflow-hidden relative shadow-sm group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
             <img src={image2} alt="Food Delivery App" className="w-full h-full object-cover object-center"/>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-[#152338] group-hover:text-[#008ba8] transition-colors">
                E-Commerce App
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md font-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.
              </p>
            </div>
          </div>

          <div
            onClick={() => setSelectedProject(caseStudies[2])}
            className="space-y-6 group cursor-pointer text-left"
          >
            <div className="w-full aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-[#ebf8fc] via-[#e2f3f9] to-[#d6edf6] p-6 sm:p-8 flex items-center justify-center gap-4 overflow-hidden relative shadow-sm group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
             <img src={image3} alt="Food Delivery App" className="w-full h-full object-cover object-center"/>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-[#152338] group-hover:text-[#008ba8] transition-colors">
                Car Rental App
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md font-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.
              </p>
            </div>
          </div>

          <div
            onClick={() => setSelectedProject(caseStudies[3])}
            className="space-y-6 group cursor-pointer text-left"
          >
            <div className="w-full aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-[#ebf8fc] via-[#e2f3f9] to-[#d6edf6] p-6 sm:p-8 flex items-center justify-center overflow-hidden relative shadow-sm group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
              
              <div className="w-full max-w-[340px] sm:max-w-[400px] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transform group-hover:scale-[1.03] transition-transform duration-300">
                <div className="h-6 bg-gray-100 px-3 flex items-center gap-1.5 border-b border-gray-200">
                  <div className="w-2 h-2 rounded-full bg-rose-400" />
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-extrabold text-[#008ba8]">Undefined</span>
                    <div className="h-2 w-14 bg-gray-100 rounded-full" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 items-center py-2">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-gray-900 leading-tight">Everything you need to run your online business</p>
                      <div className="w-12 h-3.5 bg-[#ff6b57] rounded-md" />
                    </div>
                    <div className="h-16 rounded-xl bg-teal-50 flex items-center justify-center">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                        alt="Hero Avatar"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-gray-50 opacity-60 text-[6px] font-bold">
                    <span>Slack</span>
                    <span>HubSpot</span>
                    <span>Puma</span>
                  </div>
                </div>
              </div>

            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-[#152338] group-hover:text-[#008ba8] transition-colors">
                Agency Landing Page
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md font-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.
              </p>
            </div>
          </div>

        </div>

      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-6 text-left">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[11px] font-bold text-[#008ba8] uppercase tracking-wider">
                {selectedProject.tag}
              </span>
              <h3 className="text-2xl font-extrabold text-[#152338] mt-1">
                {selectedProject.title}
              </h3>
              <p className="text-xs text-gray-400 font-medium">
                {selectedProject.category}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#ebf8fc] border border-[#d2f0f8]">
              {Object.entries(selectedProject.stats).map(([key, val]) => (
                <div key={key} className="text-center">
                  <p className="text-base sm:text-lg font-black text-[#008ba8]">{val}</p>
                  <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">{key}</p>
                </div>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              Detailed case study on how our strategy, UI/UX architecture, and technical execution scaled {selectedProject.title} with high retention and seamless performance.
            </p>

            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-800">Technologies Used:</p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  alert(`Navigating to complete ${selectedProject.title} case study dossier.`);
                  setSelectedProject(null);
                }}
                className="flex-1 py-3 rounded-xl bg-[#008ba8] hover:bg-[#007891] text-white text-xs font-semibold shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Read Full Case Study</span>
                <ExternalLink className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-3 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}