import React from 'react';

const Footer = () => {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <p>&copy; {anioActual} Mi Aplicación React.</p>
    </footer>
  );
};

export default Footer;