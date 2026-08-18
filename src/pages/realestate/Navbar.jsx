import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Search, 
  MapPin, 
  DollarSign, 
  Home, 
  ChevronUp, 
  ChevronDown, 
  Phone, 
  Mail,
  Grid
} from 'lucide-react';
import logo from "../../assets/Group 1077.png"

function Navbar() {
      const [currentSlide, setCurrentSlide] = useState(0);
      const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
      const [filters, setFilters] = useState({
        location: "Ahmedabad, India",
        price: "$1000 - $10,000",
        type: "Apartment"
      });
    
      const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      };
    
      const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      };
    
      const handleSearch = (e) => {
        e.preventDefault();
        alert(`Searching properties in ${filters.location} | Price: ${filters.price} | Type: ${filters.type}`);
      };
  return (
    <div>
        <header className="relative z-30 w-full border-b border-white/10 bg-[#0c1829]/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center gap-3 text-white/90 hover:text-white transition group focus:outline-none"
            >
              <div className="grid grid-cols-2 gap-1 p-1 group-hover:scale-105 transition-transform">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              </div>
              <span className="text-sm font-medium tracking-wide">Menu</span>
            </button>
            <div className="flex flex-col items-center">
              <img src={logo} alt="Logo" className="h-8 w-auto" />
            </div>
            <div className="flex items-center space-x-6 text-xs sm:text-sm text-white/80">
              <a 
                href="tel:+3127648976" 
                className="hidden md:flex items-center gap-2 hover:text-white transition tracking-wider border-r border-white/15 pr-6"
              >
                <span>+312 764 8976</span>
              </a>
              <a 
                href="mailto:contact@realestate.com" 
                className="hidden lg:flex items-center gap-2 hover:text-white transition tracking-wide border-r border-white/15 pr-6"
              >
                <span>contact@realestate.com</span>
              </a>
              <button 
                aria-label="Search" 
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-[#0c1829]/95 backdrop-blur-md flex flex-col p-8 transition-all duration-300">
            <div className="flex justify-between items-center pb-6 border-b border-white/10">
              <span className="text-xl font-bold tracking-[0.2em] text-white">MENETO</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-white p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col space-y-6 mt-10 text-lg font-light text-white/90">
              <a href="#properties" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c3a878] transition">Properties</a>
              <a href="#featured" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c3a878] transition">Signature Homes</a>
              <a href="#agents" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c3a878] transition">Private Advisory</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c3a878] transition">About Us</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c3a878] transition">Contact</a>
            </nav>
            <div className="mt-auto pt-8 border-t border-white/10 flex flex-col space-y-3 text-sm text-white/60">
              <p>+312 764 8976</p>
              <p>contact@realestate.com</p>
            </div>
          </div>
        )}
    </div>
  )
}

export default Navbar