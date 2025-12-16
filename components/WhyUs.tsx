import React from 'react';

const WhyUs: React.FC = () => {
  const features = [
    {
      icon: "location_on",
      title: "Qatar-Focused",
      description: "Solutions tailored for the local market regulations and consumer behavior."
    },
    {
      icon: "verified_user",
      title: "Global Standards",
      description: "We adhere to international coding and security best practices."
    },
    {
      icon: "rocket_launch",
      title: "Fast Delivery",
      description: "Rapid prototyping and agile development to get you to market faster."
    },
    {
      icon: "support_agent",
      title: "Local Support",
      description: "Dedicated support team based in Doha available when you need them."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-primary relative overflow-hidden text-white">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-accent/10 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose MMH Tech?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">We combine global technology standards with deep local market understanding.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-accent text-4xl mb-4">{feature.icon}</span>
              <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;