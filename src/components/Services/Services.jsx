import React from 'react';
import ServiceCard from './ServiceCard';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'Desenvolvimento Web',
      description: 'Criação de sites e sistemas web responsivos, rápidos e seguros.',
      icon: '💻'
    },
    {
      title: 'Aplicativos Mobile',
      description: 'Apps nativos e híbridos para iOS e Android com excelente experiência de uso.',
      icon: '📱'
    },
    {
      title: 'Consultoria Cloud',
      description: 'Migração e arquitetura em nuvem (AWS, Azure e Google Cloud).',
      icon: '☁️'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2>Nossos Serviços</h2>
        <div className="services-grid">
          {services.map((srv, index) => (
            <ServiceCard
              key={index}
              title={srv.title}
              description={srv.description}
              icon={srv.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;