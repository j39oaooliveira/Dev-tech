import React from 'react';
import Button from '../Button/Button';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h1>Transformamos Ideias em Soluções Digitais</h1>
        <p>Desenvolvimento de sistemas sob medida para impulsionar o seu negócio no mundo digital.</p>
        <div className="hero-buttons">
          <Button text="Nossos Serviços" onClick={() => (window.location.href = '#services')} />
          <Button text="Fale Conosco" variant="secondary" onClick={() => (window.location.href = '#contato')} />
        </div>
      </div>
    </section>
  );
};

export default Hero;        