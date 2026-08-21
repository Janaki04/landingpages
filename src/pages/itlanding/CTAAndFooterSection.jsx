import React, { useState } from 'react';
import { PhoneCall, CheckCircle2, Calendar, Clock, X } from 'lucide-react';

const footerColumns = [
  {
    title: 'About',
    links: [
      { name: 'About', href: '#about' },
      { name: 'Features', href: '#features' },
      { name: 'Works', href: '#works' },
      { name: 'Career', href: '#career' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'Customer Support', href: '#support' },
      { name: 'Delivery Details', href: '#delivery' },
      { name: 'Terms & Conditions', href: '#terms' },
      { name: 'Privacy Policy', href: '#privacy' },
    ],
  },
  {
    title: 'Support',
    links: [
      { name: 'Free eBooks', href: '#ebooks' },
      { name: 'Development Tutorial', href: '#tutorials' },
      { name: 'How to - Blog', href: '#blog' },
      { name: 'Youtube Playlist', href: '#youtube' },
    ],
  },
  {
    title: 'Links',
    links: [
      { name: 'Free eBooks', href: '#ebooks' },
      { name: 'Development Tutorial', href: '#tutorials' },
      { name: 'How to - Blog', href: '#blog' },
      { name: 'Youtube Playlist', href: '#youtube' },
    ],
  },
];

export default function CTAAndFooterSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '10:00 AM',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
      setFormData({ name: '', email: '', date: '', time: '10:00 AM' });
    }, 2000);
  };

  return (
    <footer className="w-full bg-white text-[#172b4d] font-sans selection:bg-[#008ba8]/20 selection:text-[#008ba8] pt-16 pb-12 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto space-y-16 lg:space-y-20">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-16 border-b border-gray-100">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#152338] tracking-tight leading-[1.2] max-w-2xl text-left">
            Take action now to stay compliant. <br />
            Grow business without tension.
          </h2>

          <div className="shrink-0">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 sm:px-10 py-4 rounded-2xl bg-[#008ba8] hover:bg-[#007891] active:scale-[0.98] text-white text-sm sm:text-base font-semibold shadow-md shadow-[#008ba8]/20 hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center gap-2.5"
            >
              <span>Book a Call</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 sm:gap-12 lg:gap-16 text-left">
          {footerColumns.map((col, idx) => (
            <div key={idx} className="space-y-5">
              <h3 className="text-base font-bold text-[#152338]">
                {col.title}
              </h3>
              <ul className="space-y-3.5">
                {col.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        const target = document.querySelector(link.href);
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="text-xs sm:text-sm text-gray-500 hover:text-[#008ba8] transition-colors duration-150 block font-normal"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-10 border-t border-gray-100 text-xs text-gray-400 font-normal">
          <p>© Copyright 2026, All Rights Reserved</p>

          <div className="flex items-center gap-6 sm:gap-8">
            <a
              href="#privacy"
              className="hover:text-[#008ba8] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="hover:text-[#008ba8] transition-colors"
            >
              Terms & Conditions
            </a>
          </div>
        </div>

      </div>

      {modalOpen && (
        <div className="fixed font-raleway inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-5 text-left">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-[#008ba8] uppercase tracking-wider">
                Schedule a Consultation
              </span>
              <h3 className="text-xl font-bold text-[#152338]">Book a Strategy Call</h3>
              <p className="text-xs text-gray-400">
                Pick a convenient time to speak with our compliance advisors.
              </p>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="text-base font-bold text-[#152338]">Call Scheduled!</h4>
                <p className="text-xs text-gray-500">
                  We've sent a calendar invitation and confirmation to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#008ba8] focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#008ba8] focus:bg-white transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#008ba8] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Time Slot
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#008ba8] focus:bg-white transition-all"
                    >
                      <option>09:00 AM</option>
                      <option>10:00 AM</option>
                      <option>01:00 PM</option>
                      <option>03:30 PM</option>
                      <option>05:00 PM</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#008ba8] hover:bg-[#007891] text-white text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Confirm Booking</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}