import React from 'react';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="group p-8 rounded-[2rem] bg-surface-light border border-gray-100 shadow-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
      <span className="material-symbols-outlined text-accent text-3xl group-hover:text-white">{icon}</span>
    </div>
    <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed mb-6">{description}</p>
    <a href="#" className="inline-flex items-center text-sm font-bold text-primary group-hover:text-accent transition-colors">
      Learn More <span className="material-symbols-outlined text-sm ml-1">chevron_right</span>
    </a>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: "devices",
      title: "Web & App Development",
      description: "Custom websites and mobile applications built for performance, scalability, and seamless user experience."
    },
    {
      icon: "terminal",
      title: "Custom Software & ERP",
      description: "Tailored software solutions to automate workflows and ERP systems integrated for your specific needs."
    },
    {
      icon: "psychology",
      title: "AI & Automation",
      description: "Leverage Artificial Intelligence to gain insights, automate support, and optimize business decision-making."
    },
    {
      icon: "campaign",
      title: "Digital Marketing",
      description: "Data-driven marketing strategies to generate leads and increase brand visibility across Qatar."
    },
    {
      icon: "design_services",
      title: "UI/UX Design",
      description: "World-class interfaces designed for intuitive user journeys and higher conversion rates."
    },
    {
      icon: "shield",
      title: "Cybersecurity",
      description: "Protect your digital assets with enterprise-grade security protocols and regular audits."
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Expertise</h2>
            <p className="text-gray-600">Comprehensive digital services designed to modernize your business operations.</p>
          </div>
          <a href="#" className="text-accent font-bold flex items-center gap-1 hover:gap-2 transition-all">
            View All Services <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;