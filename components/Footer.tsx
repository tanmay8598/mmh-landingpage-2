import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-sm font-bold">code_blocks</span>
              </div>
              <span className="text-lg font-bold text-primary">MMH Tech</span>
            </div>
            <p className="text-gray-600 text-sm mb-6">Empowering Qatar's businesses with cutting-edge technology solutions. Your trusted local partner for digital transformation.</p>
          </div>
          
          <div>
            <h4 className="text-primary font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Custom Software</a></li>
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Digital Marketing</a></li>
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Cloud Solutions</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-primary font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-primary font-medium transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Our Process</a></li>
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary font-medium transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-primary font-bold mb-6">Contact</h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5">location_on</span>
                <span>West Bay, Doha, Qatar<br />PO Box 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-sm">email</span>
                <span>hello@mmhtech.qa</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-sm">call</span>
                <span>+974 1234 5678</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">© 2024 MMH Tech. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all shadow-sm">
              <span className="material-symbols-outlined text-sm">public</span>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all shadow-sm">
              <span className="material-symbols-outlined text-sm">share</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;