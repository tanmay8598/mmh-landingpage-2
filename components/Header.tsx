import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'} border-b border-gray-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-900 rounded-xl flex items-center justify-center text-white">
              <span className="material-symbols-outlined font-bold">code_blocks</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-primary">MMH Tech</span>
          </div>
          
          <nav className="hidden md:flex gap-8">
            <a href="#services" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors">Services</a>
            <a href="#why-us" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors">Why Us</a>
            <a href="#process" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors">Process</a>
            <a href="#industries" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors">Industries</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <a href="#" className="hidden md:flex items-center justify-center h-10 px-6 rounded-full bg-gray-100 text-primary border border-gray-200 hover:bg-primary hover:text-white transition-all duration-300 text-sm font-bold">
              WhatsApp
            </a>
            <a href="#" className="flex items-center justify-center h-10 px-6 rounded-full bg-primary text-white hover:bg-accent hover:shadow-lg transition-all duration-300 text-sm font-bold">
              Get Consultation
            </a>
            <button 
                className="md:hidden p-2 text-gray-600 hover:text-primary"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
                <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 shadow-lg">
              <nav className="flex flex-col gap-4">
                <a href="#services" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</a>
                <a href="#why-us" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>Why Us</a>
                <a href="#process" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>Process</a>
                <a href="#industries" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>Industries</a>
                <a href="#" className="text-sm font-medium text-primary font-bold hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>WhatsApp</a>
              </nav>
          </div>
      )}
    </header>
  );
};

export default Header;