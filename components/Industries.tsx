import React from 'react';

const Industries: React.FC = () => {
  const industries = [
    "Real Estate",
    "Healthcare & Medical",
    "Education",
    "Retail & E-Commerce",
    "Logistics & Transport",
    "Government & Public",
    "Oil & Gas"
  ];

  return (
    <section id="industries" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10 text-center">Industries We Serve</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {industries.map((industry, index) => (
            <span key={index} className="px-6 py-3 rounded-full bg-gray-50 border border-gray-200 text-gray-700 hover:border-primary hover:text-primary hover:bg-gray-100 transition-all cursor-default shadow-sm">
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;