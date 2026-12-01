import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contato" className="footer-section">
      <div className="footer-container">
        <div className="footer-info">
          <h3>DevTech</h3>
          <p>Soluções digitais inteligentes para o seu negócio.</p>
        </div>
        <div className="footer-contact">
          <h4>Contato</h4>
          <p>Email: contato@devtech.com.br</p>
          <p>Telefone: (11) 99999-9999</p>
          <p>Endereço: Av. Inovação, 1000 - São Paulo, SP</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} DevTech. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;