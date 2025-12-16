import React from 'react';

const Process: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "Discovery",
      description: "We dive deep to understand your business goals and technical requirements."
    },
    {
      id: 2,
      title: "Design",
      description: "Creating intuitive prototypes and system architectures for your approval."
    },
    {
      id: 3,
      title: "Develop",
      description: "Agile coding sprints with regular updates and quality assurance testing."
    },
    {
      id: 4,
      title: "Launch & Scale",
      description: "Deployment to live servers followed by ongoing support and optimization."
    }
  ];

  return (
    <section id="process" className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">The MMH Way</h2>
          <p className="text-gray-600">A simple, transparent process from concept to launch.</p>
        </div>
        
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.id} className="relative flex flex-col items-start lg:items-center text-left lg:text-center group">
                <div 
                  className={`w-16 h-16 rounded-full bg-white border-2 flex items-center justify-center text-xl font-bold mb-6 z-10 relative shadow-sm transition-colors duration-300
                    ${index === 0 ? 'border-primary text-primary shadow-lg' : 'border-gray-200 text-gray-500 group-hover:border-primary group-hover:text-primary group-hover:shadow-lg'}
                  `}
                >
                  {step.id}
                </div>
                <h4 className="text-xl font-bold text-primary mb-2">{step.title}</h4>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;