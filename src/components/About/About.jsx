import React from 'react';
import './About.css';

const About = () => {
  const projetos = [
    {
      nome: 'Sistema ERP Cloud',
      descricao: 'Plataforma completa de gestão financeira e controle de estoque para redes varejistas.'
    },
    {
      nome: 'App Logística Express',
      descricao: 'Aplicativo mobile com rastreamento de entregas em tempo real e assinatura digital.'
    },
    {
      nome: 'Portal Telemedicina Saúde+',
      descricao: 'Sistema web seguro para agendamento de consultas online e prontuário eletrônico.'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-text">
          <h2>Sobre a DevTech</h2>
          <p>
            Somos uma empresa especializada em desenvolvimento de sistemas e soluções digitais,
            dedicada a criar softwares robustos, escaláveis e inovadores. Com experiência sólida
            no mercado, resolvemos problemas complexos com arquiteturas modernas.
          </p>
          <p>
            Da concepção à publicação, trabalhamos lado a lado com nossos clientes para garantir
            que cada entrega supere as expectativas e gere resultados reais.
          </p>
        </div>
        <div className="about-image">
          <div className="placeholder-image">🚀 Inovação & Tecnologia</div>
        </div>
      </div>

      <div className="projects-container">
        <h3>Projetos Realizados</h3>
        <div className="projects-grid">
          {projetos.map((proj, index) => (
            <div className="project-card" key={index}>
              <h4>{proj.nome}</h4>
              <p>{proj.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;