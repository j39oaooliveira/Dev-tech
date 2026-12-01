import React from 'react';
import Logo from '../Logo/Logo';
import Menu from '../Menu/Menu';
import './Header.css';

const Header = () => {
  return (
    <header className="header-container">
      <div className="header-content">
        <Logo />
        <Menu />
      </div>
    </header>
  );
};

export default Header;