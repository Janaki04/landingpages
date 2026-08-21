import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  ArrowRight, 
  Menu, 
  X, 
  Zap, 
  Shield, 
  BarChart3, 
  LogOut,
  User,
  Settings,
  LayoutDashboard,
  CreditCard,
  Bell
} from 'lucide-react';
import { useSlikonuesAuth } from './AuthContext';
import SlikonuesAuthModal from './AuthModal';

export default function Navbar() {
  const { user, openAuth, logout } = useSlikonuesAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [featuresDropdownOpen, setFeaturesDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(null); 
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    setActiveTab(sectionId);
    setMobileMenuOpen(false);
    setFeaturesDropdownOpen(false);
    setProfileDropdownOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SlikonuesAuthModal />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-raleway ${
          scrolled
            ? 'bg-[#e2f3f9]/90 backdrop-blur-md shadow-sm border-b border-[#ccebf5]'
            : 'bg-[#ebf8fc]/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between">
          
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, 'home')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-9 h-9 flex items-center justify-center text-[#0288a8] group-hover:scale-105 transition-transform duration-200">
              <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 fill-current">
                <path d="M16 2.5C16 2.5 10.5 7.8 10.5 15C10.5 18.04 12.96 20.5 16 20.5C19.04 20.5 21.5 18.04 21.5 15C21.5 11.2 19.5 7.8 16 2.5Z" opacity="0.3" />
                <path d="M16 4C16 4 9 9.5 9 17C9 20.86 12.14 24 16 24C19.86 24 23 20.86 23 17C23 11.5 18.5 7.2 16 4ZM16 21C13.79 21 12 19.21 12 17C12 13.8 14.2 10.2 16 8C17.8 10.2 20 13.8 20 17C20 19.21 18.21 21 16 21Z" fill="currentColor" />
                <path d="M11 6.5C11 6.5 7 10.5 7 16C7 20.97 11.03 25 16 25C20.97 25 25 20.97 25 16C25 10.5 21 6.5 21 6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#172b4d]">
              Slikonues
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10 lg:gap-12 text-sm font-medium text-[#2d3748]">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, 'home')}
              className={`transition-colors duration-150 ${activeTab === 'home' ? 'text-[#0288a8] font-semibold' : 'hover:text-[#0288a8]'}`}
            >
              Home
            </a>

            <div className="relative">
              <button
                onClick={() => setFeaturesDropdownOpen(!featuresDropdownOpen)}
                onBlur={() => setTimeout(() => setFeaturesDropdownOpen(false), 200)}
                className={`flex items-center gap-1.5 transition-colors duration-150 focus:outline-none cursor-pointer ${
                  activeTab === 'features' || featuresDropdownOpen ? 'text-[#0288a8] font-semibold' : 'hover:text-[#0288a8]'
                }`}
              >
                <span>Features</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${featuresDropdownOpen ? 'rotate-180 text-[#0288a8]' : 'text-gray-500'}`} />
              </button>

              {featuresDropdownOpen && (
                <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#ebf8fc] text-gray-700 hover:text-[#0288a8] transition-colors">
                    <BarChart3 className="w-4 h-4 text-[#0288a8]" />
                    <div>
                      <p className="text-xs font-semibold">Realtime Analytics</p>
                      <p className="text-[10px] text-gray-400">Track and optimize data</p>
                    </div>
                  </a>
                </div>
              )}
            </div>

            <a
              href="#pricing"
              onClick={(e) => scrollToSection(e, 'pricing')}
              className={`transition-colors duration-150 ${activeTab === 'pricing' ? 'text-[#0288a8] font-semibold' : 'hover:text-[#0288a8]'}`}
            >
              Pricing
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className={`transition-colors duration-150 ${activeTab === 'contact' ? 'text-[#0288a8] font-semibold' : 'hover:text-[#0288a8]'}`}
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  onBlur={() => setTimeout(() => setProfileDropdownOpen(false), 250)}
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-white border border-[#ccebf5] hover:border-[#008ba8] transition-all shadow-sm focus:outline-none cursor-pointer"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-lg object-cover"
                  />
                  <span className="text-xs font-bold text-[#152338] max-w-[90px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${profileDropdownOpen ? 'rotate-180 text-[#008ba8]' : ''}`} />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 text-left">
                    <div className="px-4 py-2.5 border-b border-gray-100">
                      <p className="text-xs font-bold text-[#152338] truncate">{user.name}</p>
                      <p className="text-[11px] text-gray-400 truncate">{user.email}</p>
                    </div>

                    <div className="py-1">
                      <button
                        onMouseDown={() => setActivePanel('workspace')}
                        className="w-full px-4 py-2 text-xs text-gray-600 hover:bg-[#ebf8fc] hover:text-[#008ba8] flex items-center gap-2.5 cursor-pointer"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5" />
                        <span>Workspace Overview</span>
                      </button>
                      <button
                        onMouseDown={() => setActivePanel('settings')}
                        className="w-full px-4 py-2 text-xs text-gray-600 hover:bg-[#ebf8fc] hover:text-[#008ba8] flex items-center gap-2.5 cursor-pointer"
                      >
                        <Settings className="w-3.5 h-3.5" />
                        <span>Account Settings</span>
                      </button>
                    </div>

                    <div className="border-t border-gray-100 pt-1">
                      <button
                        onMouseDown={logout}
                        className="w-full px-4 py-2 text-xs text-rose-500 hover:bg-rose-50 font-semibold flex items-center gap-2.5 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuth('login')}
                className="hidden sm:inline-flex items-center gap-3 pl-6 pr-3.5 py-2.5 rounded-xl bg-[#008ba8] hover:bg-[#007a94] active:scale-[0.98] text-white text-sm font-semibold shadow-md shadow-[#008ba8]/20 transition-all duration-200 cursor-pointer group"
              >
                <span>Login</span>
                <div className="w-7 h-7 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-white/60 transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-gray-200 px-6 py-5 space-y-4 shadow-xl">
            <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="block py-2 text-sm font-medium text-gray-800 hover:text-[#0288a8]">Home</a>
            <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="block py-2 text-sm font-medium text-gray-800 hover:text-[#0288a8]">Features</a>
            <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="block py-2 text-sm font-medium text-gray-800 hover:text-[#0288a8]">Pricing</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="block py-2 text-sm font-medium text-gray-800 hover:text-[#0288a8]">Contact</a>

            {user ? (
              <div className="pt-2 border-t border-gray-100 space-y-2">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-lg object-cover" />
                  <div>
                    <p className="text-xs font-bold text-gray-900">{user.name}</p>
                    <p className="text-[11px] text-gray-400">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="w-full py-2.5 text-xs text-center font-semibold text-rose-500 bg-rose-50 rounded-xl"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => { setMobileMenuOpen(false); openAuth('login'); }}
                  className="w-full py-2.5 rounded-xl border border-[#008ba8] text-[#008ba8] text-xs font-semibold"
                >
                  Login
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); openAuth('signup'); }}
                  className="w-full py-2.5 rounded-xl bg-[#008ba8] text-white text-xs font-semibold shadow-md"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {activePanel && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-5 text-left">
            <button
              onClick={() => setActivePanel(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-[#008ba8] uppercase tracking-wider">
                {activePanel === 'workspace' ? 'Workspace Dashboard' : 'Account Settings'}
              </span>
              <h3 className="text-xl font-bold text-[#152338]">
                {activePanel === 'workspace' ? `Welcome, ${user?.name}` : 'Manage Preferences'}
              </h3>
              <p className="text-xs text-gray-400">
                {activePanel === 'workspace'
                  ? 'Your subscription is active and syncing in real-time.'
                  : 'Update notifications and security options for your session.'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#ebf8fc] border border-[#d2f0f8] space-y-2 text-xs text-gray-700">
              <div className="flex justify-between font-semibold">
                <span>Account Email:</span>
                <span className="text-[#008ba8]">{user?.email}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Active Plan:</span>
                <span>Enterprise Business</span>
              </div>
            </div>

            <button
              onClick={() => setActivePanel(null)}
              className="w-full py-3 rounded-xl bg-[#008ba8] text-white text-xs font-semibold shadow-md hover:bg-[#007891] transition-all cursor-pointer"
            >
              Close Window
            </button>
          </div>
        </div>
      )}
    </>
  );
}