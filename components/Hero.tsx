import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgVph1tn-x5tQL5MaU5mYEaWttHTXpGvWs09yPT5PIkuk2YF3lJST6qYkxYPItz8SRPgP8G-uyiuC1mjsnKIXdHw0r3__2YzAakr5C1jLWQP44Pd2NVy5u1jV0m4z_v1rErrWkL24QVXBxmT3pxqEoIhEv7SoCYZbR4reLjjZxXXH-g9RJUz_FSFQFMMdco_xqXfedK4cpgGV5KpkX_OkMPjvdfuVJ9YuJ4v8SVcAD4usBn0ZT5Vs8hmfnBgaZhxmhQASjnjsLQKM" 
          alt="Abstract Doha skyline at night with digital overlay" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-background-light/90 to-background-light"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8 animate-[fadeInUp_0.5s_ease-out]">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
          <span className="text-xs font-medium text-primary uppercase tracking-wider">Top Rated Tech Partner in Qatar</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-primary mb-6 leading-[1.1]">
          Technology Solutions Built for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-teal-600">Qatar’s Growing Businesses</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Web, Mobile, AI & Digital Solutions tailored for the Qatar market. Trusted by local enterprises to deliver speed, security, and scale.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-16">
          <button className="flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-primary text-white text-base font-bold hover:bg-accent transition-all duration-300 shadow-xl shadow-primary/20 hover:shadow-accent/30">
            <span>Get Free Consultation</span>
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>
          <button className="flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-white border border-gray-200 text-primary text-base font-bold hover:bg-gray-50 hover:border-accent/50 transition-all duration-300 group shadow-sm">
            <span className="material-symbols-outlined text-green-500 group-hover:scale-110 transition-transform">chat</span>
            <span>Talk on WhatsApp</span>
          </button>
        </div>
        
        <div className="border-t border-gray-200 pt-10 w-full max-w-4xl">
          <p className="text-sm text-gray-500 mb-6 uppercase tracking-widest font-semibold">Trusted by Innovative Companies in Doha</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 text-primary">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-3xl">apartment</span>
              <span className="font-bold text-lg">REALESTATE QA</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-3xl">shopping_bag</span>
              <span className="font-bold text-lg">DOHA RETAIL</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-3xl">local_shipping</span>
              <span className="font-bold text-lg">LOGISTICS CO</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-3xl">school</span>
              <span className="font-bold text-lg">EDU QATAR</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;