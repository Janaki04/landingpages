import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Search, 
  LogIn, 
  LogOut, 
  ChevronDown, 
  Heart, 
  Settings, 
  ShieldCheck,
  Compass
} from 'lucide-react';
import logo from "../../assets/Group 1077.png";
import AuthModal from "../../components/AuthModal";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authView, setAuthView] = useState('login'); 
  const [activeSection, setActiveSection] = useState('hero');
  
  const [user, setUser] = useState(null);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navigationRoutes = [
    { label: 'Home', sectionId: 'hero' },
    { label: 'About Us', sectionId: 'about' },
    { label: 'Cities', sectionId: 'cities' },
    { label: 'Properties', sectionId: 'properties' },
    { label: 'Our Agents', sectionId: 'agents' },
    { label: 'Testimonials', sectionId: 'testimonials' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  useEffect(() => {
    try {
      const storedSession = sessionStorage.getItem('meneto_user_session');
      if (storedSession) {
        setUser(JSON.parse(storedSession));
      }
    } catch (err) {
      console.error('Failed to read user session:', err);
    }
  }, []);

  useEffect(() => {
    const sectionIds = navigationRoutes.map(route => route.sectionId);
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (e, sectionId) => {
    if (e) e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
  };

  const openAuth = (view) => {
    setAuthView(view);
    setAuthModalOpen(true);
    setMobileMenuOpen(false);
  };

  const handleAuthSuccess = (userData) => {
    const activeUser = {
      name: userData?.fullName || userData?.name || 'Alexander Wright',
      email: userData?.email || 'user@meneto.com',
      avatar: userData?.avatar || null
    };

    setUser(activeUser);
    try {
      sessionStorage.setItem('meneto_user_session', JSON.stringify(activeUser));
    } catch (err) {
      console.error('Failed to save user session:', err);
    }

    setAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    try {
      sessionStorage.removeItem('meneto_user_session');
    } catch (err) {
      console.error('Failed to clear user session:', err);
    }

    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .trim()
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div>
      <header className="fixed top-0 left-0 w-full z-40 border-b font-bon-serif border-white/10 bg-[#0c1829]/75 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-3 text-white/90 hover:text-white transition group focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <div className="grid grid-cols-2 gap-1 p-1 group-hover:scale-105 transition-transform">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
            </div>
            <span className="text-sm font-medium tracking-wide">Menu</span>
          </button>

          <div 
            onClick={(e) => scrollToSection(e, 'hero')} 
            className="flex flex-col items-center cursor-pointer select-none"
          >
            <img src={logo} alt="MENETO Logo" className="h-8 w-auto hover:opacity-90 transition-opacity" />
          </div>

          <div className="flex items-center space-x-3 sm:space-x-5 text-xs sm:text-sm text-white/80">
            <a 
              href="tel:+3127648976" 
              className="hidden xl:flex items-center gap-2 hover:text-white transition tracking-wider border-r border-white/15 pr-5"
            >
              <span>+312 764 8976</span>
            </a>

            <button 
              onClick={(e) => scrollToSection(e, 'properties')}
              aria-label="Search properties" 
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition"
            >
              <Search className="w-4 h-4" />
            </button>

            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2.5 bg-white/5 hover:bg-white/10 border border-white/15 rounded-full py-1.5 pl-1.5 pr-3 transition group focus:outline-none"
                >
                  <div className="w-7 h-7 rounded-full bg-[#c3a878] text-white flex items-center justify-center text-xs font-bold font-sans shadow">
                    {getInitials(user.name)}
                  </div>
                  <span className="hidden md:inline font-sans text-xs text-white/90 font-medium max-w-[110px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-[#0e1e33] border border-white/15 rounded-2xl shadow-2xl p-2 z-50 text-white font-sans animate-fadeIn">
                    
                    <div className="p-3 border-b border-white/10 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#c3a878] text-white flex items-center justify-center text-sm font-bold shadow shrink-0">
                        {getInitials(user.name)}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-semibold text-white truncate">{user.name}</span>
                        <span className="text-[11px] text-slate-400 truncate">{user.email}</span>
                      </div>
                    </div>

                    <div className="py-2 space-y-0.5 text-xs text-slate-300">
                      <button
                        onClick={(e) => scrollToSection(e, 'properties')}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 hover:text-white transition text-left"
                      >
                        <Heart className="w-4 h-4 text-[#c3a878]" />
                        <span>Saved Estates</span>
                      </button>

                      <button
                        onClick={(e) => scrollToSection(e, 'agents')}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 hover:text-white transition text-left"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#c3a878]" />
                        <span>Private Advisory</span>
                      </button>

                      <button
                        onClick={(e) => scrollToSection(e, 'contact')}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 hover:text-white transition text-left"
                      >
                        <Settings className="w-4 h-4 text-slate-400" />
                        <span>Contact & Support</span>
                      </button>
                    </div>

                    <div className="pt-1.5 border-t border-white/10">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition text-left text-xs font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Log Out</span>
                      </button>
                    </div>

                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={() => openAuth('login')}
                  className="hidden sm:flex items-center gap-1.5 text-white/90 hover:text-[#c3a878] transition font-sans text-xs px-3 py-2"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Log In</span>
                </button>

                <button
                  onClick={() => openAuth('signup')}
                  className="bg-[#c3a878] hover:bg-[#b09464] active:scale-95 text-white font-sans text-xs font-medium px-4 py-2 rounded-xl transition shadow-md shadow-[#c3a878]/25"
                >
                  Sign Up
                </button>
              </>
            )}

          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0c1829]/95 backdrop-blur-md flex flex-col p-8 transition-all duration-300 font-sans">
          <div className="flex justify-between items-center pb-6 border-b border-white/10">
            <span 
              onClick={(e) => scrollToSection(e, 'hero')} 
              className="text-xl font-bold tracking-[0.2em] text-white cursor-pointer"
            >
              MENETO
            </span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-white p-2" aria-label="Close drawer">
              <X className="w-6 h-6" />
            </button>
          </div>

          {user && (
            <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#c3a878] text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {getInitials(user.name)}
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate">{user.name}</h4>
                  <p className="text-xs text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-red-400 hover:text-red-300 rounded-lg shrink-0 ml-2"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          <nav className="flex flex-col space-y-4 mt-8 text-base sm:text-lg font-light text-white/90 overflow-y-auto">
            {navigationRoutes.map((route) => {
              const isActive = activeSection === route.sectionId;
              return (
                <a
                  key={route.sectionId}
                  href={`#${route.sectionId}`}
                  onClick={(e) => scrollToSection(e, route.sectionId)}
                  className={`flex items-center justify-between py-2 transition-all ${
                    isActive 
                      ? 'text-[#c3a878] font-normal pl-3 border-l-2 border-[#c3a878]' 
                      : 'hover:text-[#c3a878] hover:translate-x-1'
                  }`}
                >
                  <span>{route.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#c3a878]"></span>}
                </a>
              );
            })}
          </nav>

          {!user && (
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-3">
              <button
                onClick={() => openAuth('login')}
                className="w-full py-2.5 rounded-xl border border-white/20 text-white text-xs font-sans hover:bg-white/10 transition"
              >
                Log In
              </button>
              <button
                onClick={() => openAuth('signup')}
                className="w-full py-2.5 rounded-xl bg-[#c3a878] text-white text-xs font-sans font-medium hover:bg-[#b09464] transition"
              >
                Sign Up
              </button>
            </div>
          )}

          <div className="mt-auto pt-6 border-t border-white/10 flex flex-col space-y-2 text-xs text-white/60">
            <p>+312 764 8976</p>
            <p>contact@realestate.com</p>
          </div>
        </div>
      )}

      <AuthModal 
        isOpen={authModalOpen}
        initialView={authView}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}