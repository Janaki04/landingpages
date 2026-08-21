import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  CreditCard, 
  Code2, 
  Building2, 
  Sparkles, 
  ExternalLink,
  Layers
} from 'lucide-react';
import Layout from '../pages/realestate/Layout';
import DigitalLayout from './digitalmoney/DigitalLayout';
import { AuthProvider } from '../pages/digitalmoney/AuthContext';
import { SlikonuesAuthProvider } from '../pages/itlanding/AuthContext';
import ItLayout from './itlanding/ItLayout';

export default function MainDashboard() {
  const [activePortal, setActivePortal] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activePortal]);

  const portals = [
    {
      id: 'realestate',
      badge: 'Signature Living',
      title: 'Real Estate Landing Page (MENETO)',
      description: 'Ultra-luxury curated estates, private penthouses, property filters, and personal advisory scheduling.',
      icon: Building2,
      accentColor: '#c3a878',
      bgGlow: 'from-[#c3a878]/20 to-transparent',
      borderHover: 'hover:border-[#c3a878]/50',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      tags: ['Luxury Villas', 'Agent Advisory', 'Estates']
    },
    {
      id: 'fintech',
      badge: 'Fintech & Web3',
      title: 'Digital Money Landing Page',
      description: 'Borderless currency exchanges, smart digital wallet architecture, and multi-chain liquidity solutions.',
      icon: CreditCard,
      accentColor: '#10b981',
      bgGlow: 'from-emerald-600/20 to-transparent',
      borderHover: 'hover:border-emerald-500/40',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
      tags: ['Crypto Wallet', 'Global Pay', 'Zero Fees']
    },
    {
      id: 'it',
      badge: 'Cloud & SaaS',
      title: 'IT & Infrastructure Landing Page',
      description: 'Modern engineering workflows, cloud native architectures, devops automation, and cyber security stacks.',
      icon: Code2,
      accentColor: '#3b82f6',
      bgGlow: 'from-blue-600/20 to-transparent',
      borderHover: 'hover:border-blue-500/40',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      tags: ['Cloud DevOps', 'Microservices', 'Kubernetes']
    }
  ];

  if (activePortal === 'fintech') {
    return (
      <div className="relative">
        <button
          onClick={() => setActivePortal(null)}
          className="fixed top-24 right-4 z-50 bg-[#9381ff]/90 border border-white/20 hover:border-[#9381ff] text-white px-3.5 py-1.5 rounded-full text-xs flex items-center gap-1.5 shadow-xl backdrop-blur-sm transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit to Launcher</span>
        </button>
        <AuthProvider>
          <DigitalLayout onBack={() => setActivePortal(null)} />
        </AuthProvider>
      </div>
    );
  }

  if (activePortal === 'it') {
    return (
      <div className="relative">
        <button
          onClick={() => setActivePortal(null)}
          className="fixed top-24 right-4 z-50 bg-[#0288a8]/90 border border-white/20 hover:border-[#0288a8] text-white px-3.5 py-1.5 rounded-full text-xs flex items-center gap-1.5 shadow-xl backdrop-blur-sm transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit to Launcher</span>
        </button>
        <SlikonuesAuthProvider>
          <ItLayout onBack={() => setActivePortal(null)} />
        </SlikonuesAuthProvider>
      </div> 
    );
  }

  if (activePortal === 'realestate') {
    return (
      <div className="relative">
        <button
          onClick={() => setActivePortal(null)}
          className="fixed top-24 right-4 z-50 bg-[#0c1829]/90 border border-white/20 hover:border-[#c3a878] text-white px-3.5 py-1.5 rounded-full text-xs flex items-center gap-1.5 shadow-xl backdrop-blur-sm transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit to Launcher</span>
        </button>
        <Layout />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08111e] text-white font-sans relative flex flex-col justify-between selection:bg-[#c3a878] selection:text-white p-6 sm:p-6 lg:p-6 overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#c3a878]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      
      <header className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between pb-8 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#c3a878] to-amber-200 flex items-center justify-center text-slate-950 shadow-md">
            <Layers className="w-4 h-4" />
          </div>
          <span className="font-bold tracking-[0.2em] text-sm uppercase text-slate-200">Portfolio Hub</span>
        </div>
        <span className="text-xs text-slate-400 hidden sm:inline">Select a portal to explore</span>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto w-full py-6 lg:py-6">
        <div className="max-w-2xl mb-12">
          <div className="flex w-fit items-center gap-2 text-xs uppercase tracking-widest text-[#c3a878] bg-[#c3a878]/10 px-3 py-1 rounded-full border border-[#c3a878]/20 mb-3">
            <Sparkles className="w-3 h-3" /> Selected Landing Experiences
          </div>
          <h1 className="text-start text-3xl sm:text-5xl font-serif font-normal tracking-tight text-white leading-tight">
            Curated Showcase Portals
          </h1>
          <p className="text-start text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
            Click any portal card below to launch into the full interactive landing experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portals.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => setActivePortal(item.id)}
                className={`group cursor-pointer rounded-3xl bg-[#0e1e33] border border-white/10 ${item.borderHover} overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col`}
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1e33] via-transparent to-transparent" />
                  
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-medium tracking-wider text-slate-200 border border-white/10 uppercase">
                    {item.badge}
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-[#c3a878] group-hover:text-slate-950 transition-colors">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-wide group-hover:text-[#c3a878] transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light mb-6 flex-1">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {item.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[10px] bg-white/5 text-slate-300 px-2.5 py-1 rounded-md border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#c3a878] group-hover:text-white transition-colors">
                    <span className="flex items-center gap-1.5">
                      Explore Portal <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                    <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </main>

      <footer className="relative z-10 max-w-7xl mx-auto w-full pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>&copy; 2026 Interactive Experience Hub. All Rights Reserved.</p>
        <span className="text-slate-400 font-light">Modular Component System</span>
      </footer>
    </div>
  );
}