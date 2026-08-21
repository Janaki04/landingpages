import React, { useState } from 'react';
import { 
  TrendingUp, 
  Wallet, 
  LayoutGrid, 
  ArrowRight, 
  X, 
  CheckCircle2 
} from 'lucide-react';

const solutions = [
  {
    id: 1,
    title: 'Grow your Business',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer.',
    icon: TrendingUp,
    iconColor: 'text-[#e5a93c]',
    iconBg: 'bg-[#fff5e3]',
    accent: '#e5a93c',
    featured: false,
    details: [
      'Automated marketing funnels and lifecycle workflows',
      'Real-time traffic acquisition and conversion metrics',
      'Scalable pipeline management tailored to high-growth teams'
    ]
  },
  {
    id: 2,
    title: 'Drive more Sales',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer.',
    icon: Wallet,
    iconColor: 'text-[#22c55e]',
    iconBg: 'bg-[#eafaf1]',
    accent: '#008ba8',
    featured: true, 
    details: [
      'Multi-currency checkout integration with sub-second processing',
      'AI-powered upsell recommendations and cart recovery',
      'Smart customer segmentation for targeted promotions'
    ]
  },
  {
    id: 3,
    title: 'Multiple Modern Layouts',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer.',
    icon: LayoutGrid,
    iconColor: 'text-[#008ba8]',
    iconBg: 'bg-[#e2f3f9]',
    accent: '#008ba8',
    featured: false,
    details: [
      'Pre-built conversion-optimized landing pages',
      'Fully responsive modular design system components',
      'Dark and light mode support with fluid CSS variables'
    ]
  }
];

export default function SolutionsFeaturesSection() {
  const [activeCardId, setActiveCardId] = useState(2);
  const [selectedSolution, setSelectedSolution] = useState(null);

  return (
    <section className="py-24 px-6 sm:px-10 lg:px-16 bg-white font-raleway text-[#172b4d] relative selection:bg-[#008ba8]/20 selection:text-[#008ba8]">
      <div className="max-w-7xl mx-auto space-y-16 lg:space-y-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          
          <div className="lg:col-span-6 space-y-3 text-left">
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#008ba8] uppercase">
              WHAT WE DO
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#152338] tracking-tight leading-[1.15]">
              Perfect solution for <br className="hidden sm:inline" />
              your business
            </h2>
          </div>

          <div className="lg:col-span-6 text-left">
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-lg font-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor, commodo. Amet, aliquam condimentum.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-10 items-stretch">
          {solutions.map((item) => {
            const Icon = item.icon;
            const isSelected = activeCardId === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setActiveCardId(item.id)}
                className={`rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-white shadow-[0_25px_60px_rgba(0,0,0,0.08)] border border-gray-100/90 -translate-y-2'
                    : 'bg-transparent hover:bg-white/60 hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                <div>
                  <div className={`w-16 h-16 rounded-2xl ${item.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}>
                    <Icon className={`w-8 h-8 ${item.iconColor} stroke-[2]`} />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#152338] mt-8 mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-8">
                  {isSelected ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSolution(item);
                      }}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#008ba8] hover:bg-[#007891] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#008ba8]/25 hover:shadow-lg transition-all duration-200 cursor-pointer group"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSolution(item);
                      }}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#152338] hover:text-[#008ba8] transition-colors cursor-pointer group"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {selectedSolution && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-6">
            
            <button
              onClick={() => setSelectedSolution(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl ${selectedSolution.iconBg} flex items-center justify-center shrink-0`}>
                <selectedSolution.icon className={`w-7 h-7 ${selectedSolution.iconColor}`} />
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#008ba8] uppercase tracking-wider">Solution Details</span>
                <h4 className="text-lg font-bold text-[#152338] leading-tight">{selectedSolution.title}</h4>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {selectedSolution.description}
            </p>

            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-bold text-[#152338]">Core Capabilities:</p>
              {selectedSolution.details.map((point, index) => (
                <div key={index} className="flex items-start gap-2.5 text-xs text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-[#008ba8] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedSolution(null)}
              className="w-full py-3 rounded-xl bg-[#008ba8] hover:bg-[#007891] text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </section>
  );
}