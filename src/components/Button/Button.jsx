import React from 'react';
import './Button.css';

const Button = ({ text, onClick, variant = 'primary' }) => {
  return (
    <button className={`custom-button ${variant}`} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;


