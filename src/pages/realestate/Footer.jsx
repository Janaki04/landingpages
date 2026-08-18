import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';

export default function FooterWithCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsModalOpen(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1800);
  };

  const footerLinks = {
    about: {
      title: 'About',
      links: [
        { label: 'About', href: '#about' },
        { label: 'Features', href: '#features' },
        { label: 'Works', href: '#works' },
        { label: 'Career', href: '#career' }
      ]
    },
    company: {
      title: 'Company',
      links: [
        { label: 'Customer Support', href: '#support' },
        { label: 'Delivery Details', href: '#delivery' },
        { label: 'Terms & Conditions', href: '#terms' },
        { label: 'Privacy Policy', href: '#privacy' }
      ]
    },
    types: {
      title: 'Types',
      links: [
        { label: 'Apartment', href: '#apartment' },
        { label: 'Villa & Condo', href: '#villa-condo' },
        { label: 'Family House', href: '#family-house' },
        { label: 'House & Villa', href: '#house-villa' }
      ]
    },
    links: {
      title: 'Links',
      links: [
        { label: 'Contact Us', href: '#contact' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Submission', href: '#submission' },
        { label: 'Pricing', href: '#pricing-alt' }
      ]
    }
  };

  return (
    <footer className="w-full font-sans">
      <div className="w-full bg-[#c3a878] py-6 sm:py-6 px-4 sm:px-12 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8">
          <h2 className="text-white font-serif text-3xl sm:text-4xl lg:text-3xl font-light tracking-wide text-center sm:text-left">
            Do you have Questions ?
          </h2>

          <button
            onClick={() => setIsModalOpen(true)}
            className="whitespace-nowrap bg-white hover:bg-slate-50 active:scale-95 text-slate-800 font-normal text-sm sm:text-base px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl shadow-lg transition-all duration-200"
          >
            Connect Us Today
          </button>
        </div>
      </div>

      <div className="w-full bg-[#0c1829] text-white pt-16 pb-12 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 sm:gap-12 pb-16">
            {Object.values(footerLinks).map((column, idx) => (
              <div key={idx} className="flex flex-col space-y-4">
                <h3 className="text-white font-bold text-sm sm:text-base tracking-wider mb-2">
                  {column.title}
                </h3>
                <ul className="space-y-3.5">
                  {column.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-[#c3a878] text-xs sm:text-sm font-light transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
            <p className="font-semibold tracking-wide text-slate-300">
              &copy; Copyright 2022, All Rights Reserved
            </p>

            <div className="flex items-center space-x-8 font-light">
              <a href="#privacy" className="hover:text-slate-200 transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-slate-200 transition-colors">
                Terms & Conditions
              </a>
            </div>
          </div>

        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg bg-[#0c1829] border border-slate-700/60 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#c3a878] animate-bounce" />
                <h4 className="text-xl font-serif text-white">Message Received!</h4>
                <p className="text-xs text-slate-400">Our team will get back to you shortly.</p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h3 className="text-2xl font-serif font-normal text-white">
                    Connect with Us
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Have questions about our signature properties? Let us know.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#c3a878] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#c3a878] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="How can we help you today?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#c3a878] transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-[#c3a878] hover:bg-[#b09464] active:scale-98 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md transition"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}