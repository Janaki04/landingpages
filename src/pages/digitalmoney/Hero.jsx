import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Coins, 
  Globe2, 
  BadgePercent,
  LogOut,
  User,
  CreditCard,
  Settings
} from 'lucide-react';
import logo from "../../assets/Logo.png";
import { useAuth } from './AuthContext';
import AuthModal from './AuthModal';

export default function HeroLandingPage() {
  const { user, openAuth, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [businessDropdownOpen, setBusinessDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setBusinessDropdownOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#181824] font-outfit antialiased overflow-x-hidden relative selection:bg-indigo-100 selection:text-indigo-600">
      {/* Background Soft Glow Orbs */}
      <div className="absolute top-12 right-[42%] w-48 h-48 bg-indigo-200/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-16 right-10 w-44 h-44 bg-rose-200/40 rounded-full blur-2xl pointer-events-none -z-10" />

      <AuthModal />

      {/* ================= FIXED TOP NAVBAR ================= */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-4' 
            : 'bg-white/80 backdrop-blur-sm py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          <a 
            href="#home" 
            onClick={(e) => scrollTo(e, 'home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img src={logo} alt="Logo" className="w-16 h-10 object-contain" />
          </a>

          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-600">
            <a 
              href="#home" 
              onClick={(e) => scrollTo(e, 'home')}
              className="text-gray-900 font-semibold hover:text-[#9381ff] transition-colors"
            >
              Home
            </a>
            
            <a 
              href="#services" 
              onClick={(e) => scrollTo(e, 'services')}
              className="hover:text-[#9381ff] transition-colors"
            >
              Service
            </a>
            
            <div className="relative">
              <button
                onClick={() => setBusinessDropdownOpen(!businessDropdownOpen)}
                onBlur={() => setTimeout(() => setBusinessDropdownOpen(false), 200)}
                className="flex items-center gap-1.5 hover:text-[#9381ff] transition-colors focus:outline-none"
              >
                <span>Business</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${businessDropdownOpen ? 'rotate-180 text-[#9381ff]' : 'text-gray-400'}`} />
              </button>

              {businessDropdownOpen && (
                <div className="absolute top-full mt-3 left-0 w-44 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <a 
                    href="#services" 
                    onClick={(e) => scrollTo(e, 'services')}
                    className="block px-4 py-2 text-xs text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 font-medium"
                  >
                    How It Works
                  </a>
                  <a 
                    href="#pricing" 
                    onClick={(e) => scrollTo(e, 'pricing')}
                    className="block px-4 py-2 text-xs text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 font-medium"
                  >
                    Pricing Plans
                  </a>
                </div>
              )}
            </div>

            <a 
              href="#footer" 
              onClick={(e) => scrollTo(e, 'footer')}
              className="hover:text-[#9381ff] transition-colors"
            >
              Help
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  onBlur={() => setTimeout(() => setProfileDropdownOpen(false), 250)}
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-gray-50 border border-gray-200/80 hover:border-[#9381ff] hover:bg-white transition-all shadow-sm focus:outline-none"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-full bg-indigo-100 object-cover border border-white"
                  />
                  <span className="text-xs font-semibold text-gray-800 hidden sm:inline-block max-w-[90px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${profileDropdownOpen ? 'rotate-180 text-[#9381ff]' : ''}`} />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2.5 border-b border-gray-100">
                      <p className="text-xs font-bold text-[#151329] truncate">{user.name}</p>
                      <p className="text-[11px] text-gray-400 truncate">{user.email}</p>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => alert('Viewing account details')}
                        className="w-full px-4 py-2 text-xs text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 flex items-center gap-2.5"
                      >
                        <User className="w-3.5 h-3.5" />
                        <span>My Profile</span>
                      </button>
                      <button
                        onClick={() => alert('Viewing connected cards')}
                        className="w-full px-4 py-2 text-xs text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 flex items-center gap-2.5"
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>Linked Cards</span>
                      </button>
                      <button
                        onClick={() => alert('Opening settings')}
                        className="w-full px-4 py-2 text-xs text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 flex items-center gap-2.5"
                      >
                        <Settings className="w-3.5 h-3.5" />
                        <span>Settings</span>
                      </button>
                    </div>

                    <div className="border-t border-gray-100 pt-1">
                      <button
                        onClick={logout}
                        className="w-full px-4 py-2 text-xs text-rose-500 hover:bg-rose-50 font-semibold flex items-center gap-2.5"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => openAuth('signup')}
                  className="hidden sm:inline-flex items-center justify-center px-7 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-[#9f8fff] to-[#8d79ff] shadow-[0_10px_20px_rgba(147,129,255,0.35)] hover:shadow-[0_14px_24px_rgba(147,129,255,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  Sign up/Login
                </button>
              </div>
            )}

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

       
        {mobileMenuOpen && (
          <div className="md:hidden px-6 pt-4 pb-6 bg-white/98 backdrop-blur-md border-b border-gray-100 space-y-4 shadow-xl">
            <a 
              href="#home" 
              onClick={(e) => scrollTo(e, 'home')}
              className="block py-2 text-base font-medium text-gray-900 hover:text-indigo-600"
            >
              Home
            </a>
            <a 
              href="#services" 
              onClick={(e) => scrollTo(e, 'services')}
              className="block py-2 text-base font-medium text-gray-600 hover:text-indigo-600"
            >
              Service
            </a>
            <a 
              href="#pricing" 
              onClick={(e) => scrollTo(e, 'pricing')}
              className="block py-2 text-base font-medium text-gray-600 hover:text-indigo-600"
            >
              Business
            </a>
            <a 
              href="#footer" 
              onClick={(e) => scrollTo(e, 'footer')}
              className="block py-2 text-base font-medium text-gray-600 hover:text-indigo-600"
            >
              Help
            </a>

            {user ? (
              <div className="pt-2 border-t border-gray-100 space-y-2">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-indigo-100" />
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
                  className="w-full py-2.5 rounded-full text-xs font-semibold text-[#8f7cff] border border-[#c3baff]"
                >
                  Log in
                </button>
                <button 
                  onClick={() => { setMobileMenuOpen(false); openAuth('signup'); }}
                  className="w-full py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#9f8fff] to-[#8d79ff] shadow-md"
                >
                  Sign up
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 sm:pt-36 lg:pt-40 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] leading-[1.12] font-black text-[#151329] tracking-[-0.03em]">
              Fastest Money <br className="hidden sm:inline" />
              Transfer, Shopping <br className="hidden sm:inline" />
              From One Account
            </h1>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-md font-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button 
                onClick={(e) => scrollTo(e, 'services')}
                className="px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-[#9e8eff] to-[#8f7cff] shadow-[0_12px_28px_rgba(157,140,255,0.45)] hover:shadow-[0_16px_32px_rgba(157,140,255,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                Read More
              </button>

              <button 
                onClick={(e) => scrollTo(e, 'pricing')}
                className="px-8 py-3.5 rounded-full text-sm font-medium text-[#8f7cff] bg-white border border-[#c3baff] hover:bg-indigo-50/50 hover:border-[#8f7cff] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                Get a Quote
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center items-center min-h-[440px] sm:min-h-[500px]">
            <div 
              className="absolute top-8 right-16 sm:right-28 w-56 sm:w-72 h-56 sm:h-72 bg-[#ffa4b2] opacity-80"
              style={{ borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%' }}
            />
            <div 
              className="relative w-80 sm:w-[420px] h-80 sm:h-[420px] bg-gradient-to-br from-[#a594ff] to-[#927eff] shadow-[0_24px_50px_rgba(147,129,255,0.25)] transition-all duration-700 hover:scale-[1.02]"
              style={{ borderRadius: '42% 58% 68% 32% / 36% 45% 55% 64%' }}
            />

            <div className="absolute top-24 left-6 sm:left-12 group bg-white/90 backdrop-blur-md p-3.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-white/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-bounce [animation-duration:5s]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-50 to-rose-100 flex items-center justify-center">
                <BadgePercent className="w-5 h-5 text-[#ff718b]" />
              </div>
            </div>

            <div className="absolute bottom-16 left-12 sm:left-20 group bg-white/90 backdrop-blur-md p-3.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-white/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-bounce [animation-duration:6s] [animation-delay:1s]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-50 to-indigo-100 flex items-center justify-center">
                <Coins className="w-5 h-5 text-[#8874ff]" />
              </div>
            </div>

            <div className="absolute bottom-6 right-8 sm:right-16 group bg-white/90 backdrop-blur-md p-3.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-white/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-bounce [animation-duration:5.5s] [animation-delay:2s]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-50 to-rose-100 flex items-center justify-center">
                <Globe2 className="w-5 h-5 text-[#ff718b]" />
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}