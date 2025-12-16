import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-primary">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-blue-900/40 z-0"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Let’s Build Something Powerful for Your Business</h2>
        <p className="text-xl text-gray-300 mb-10">Ready to modernize your operations? Book a free discovery call with our experts in Doha today.</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="w-full sm:w-auto h-14 px-8 rounded-full bg-white text-primary text-lg font-bold hover:bg-gray-100 transition-all duration-300 shadow-xl flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">calendar_today</span>
            Book Free Call
          </button>
          <button className="w-full sm:w-auto h-14 px-8 rounded-full bg-[#25D366] text-white text-lg font-bold hover:brightness-110 transition-all duration-300 shadow-xl flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">chat</span>
            WhatsApp Chat
          </button>
        </div>
        
        <p className="mt-6 text-sm text-gray-400 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-sm">call</span>
          Call us directly: +974 1234 5678
        </p>
      </div>
    </section>
  );
};

export default CallToAction;