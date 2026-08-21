import React, { useState } from 'react';
import { Download, CheckCircle2, ArrowRight } from 'lucide-react';

const footerData = [
  {
    title: 'Company',
    links: [
      { name: 'About', href: '#about' },
      { name: 'Features', href: '#features' },
      { name: 'Works', href: '#works' },
      { name: 'Career', href: '#career' }
    ]
  },
  {
    title: 'Help',
    links: [
      { name: 'Customer Support', href: '#support' },
      { name: 'Delivery Details', href: '#delivery' },
      { name: 'Terms & Conditions', href: '#terms' },
      { name: 'Privacy Policy', href: '#privacy' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { name: 'Free eBooks', href: '#ebooks' },
      { name: 'Development Tutorial', href: '#tutorial' },
      { name: 'How to - Blog', href: '#blog' },
      { name: 'Youtube Playlist', href: '#youtube' }
    ]
  },
  {
    title: 'Links',
    links: [
      { name: 'Free eBooks', href: '#ebooks' },
      { name: 'Development Tutorial', href: '#tutorial' },
      { name: 'How to - Blog', href: '#blog' },
      { name: 'Youtube Playlist', href: '#youtube' }
    ]
  }
];

export default function FooterAndCTASection() {
  const [downloadStatus, setDownloadStatus] = useState('idle'); 

  const handleDownload = () => {
    setDownloadStatus('downloading');
    setTimeout(() => {
      setDownloadStatus('completed');
      setTimeout(() => setDownloadStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <footer className="w-full bg-white text-[#181824] py-16 sm:py-20 px-6 sm:px-10 lg:px-16 selection:bg-indigo-100 selection:text-indigo-600 font-outfit">
      <div className="max-w-7xl mx-auto space-y-20 sm:space-y-24">
        
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#9b89ff] via-[#9481ff] to-[#a08fff] px-8 py-14 sm:px-14 sm:py-16 md:px-20 md:py-20 shadow-[0_20px_50px_rgba(155,137,255,0.3)]">
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-indigo-900/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-white leading-[1.2] tracking-tight text-center md:text-left max-w-lg">
              Grow your business fast <br className="hidden sm:inline" />
              with Sark SaaS Landing.
            </h2>

            <div className="shrink-0">
              <button
                onClick={handleDownload}
                disabled={downloadStatus === 'downloading'}
                className="w-48 sm:w-56 py-4 px-8 rounded-full bg-white text-[#9481ff] font-semibold text-sm sm:text-base shadow-[0_10px_25px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-80"
              >
                {downloadStatus === 'idle' && (
                  <>
                    <span>Download Now</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}

                {downloadStatus === 'downloading' && (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#9481ff] border-t-transparent rounded-full animate-spin" />
                    <span>Preparing...</span>
                  </div>
                )}

                {downloadStatus === 'completed' && (
                  <div className="flex items-center gap-2 text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Downloaded!</span>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 sm:gap-12 lg:gap-16 pt-2">
          {footerData.map((column, idx) => (
            <div key={idx} className="space-y-6">
              <h3 className="text-base sm:text-lg font-bold text-[#151329] tracking-tight">
                {column.title}
              </h3>
              <ul className="space-y-4">
                {column.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-gray-500 hover:text-[#9481ff] transition-colors duration-200 block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </footer>
  );
}