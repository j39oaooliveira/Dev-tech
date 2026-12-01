     import React from 'react';

const Menu = () => {
  return (
    <nav>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <li><a href="#hero" style={{ textDecoration: 'none', color: 'var(--text-dark)', fontWeight: '500' }}>Início</a></li>
        <li><a href="#about" style={{ textDecoration: 'none', color: 'var(--text-dark)', fontWeight: '500' }}>Sobre e Projetos</a></li>
        <li><a href="#services" style={{ textDecoration: 'none', color: 'var(--text-dark)', fontWeight: '500' }}>Serviços</a></li>
        <li><a href="#contato" style={{ textDecoration: 'none', color: 'var(--text-dark)', fontWeight: '500' }}>Contato</a></li>
      </ul>
    </nav>
  );
};

export default Menu;  