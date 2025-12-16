import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      text: "\"MMH Tech transformed our outdated systems into a seamless digital platform. Their local team in Doha was incredibly responsive.\"",
      initials: "AK",
      name: "Ahmed K.",
      role: "CEO, Al-Rayyan Logistics"
    },
    {
      text: "\"Professional, timely, and technically brilliant. The app they built for us has doubled our customer engagement in 3 months.\"",
      initials: "SJ",
      name: "Sarah J.",
      role: "Marketing Director, Doha Retail Group"
    },
    {
      text: "\"Best tech partner we've worked with. They understand the nuances of the Qatari market and delivered exactly what we needed.\"",
      initials: "MA",
      name: "Mohammed A.",
      role: "Founder, Education First"
    }
  ];

  return (
    <section className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Trusted by businesses across Qatar</h2>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-accent-gold fill-current">star</span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div key={index} className="p-8 rounded-2xl bg-white border border-gray-200 relative shadow-soft">
              <span className="material-symbols-outlined text-gray-200 text-6xl absolute top-6 right-6">format_quote</span>
              <p className="text-gray-600 mb-6 relative z-10">{item.text}</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-primary font-bold">{item.initials}</div>
                <div>
                  <p className="text-primary font-bold text-sm">{item.name}</p>
                  <p className="text-gray-500 text-xs">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;