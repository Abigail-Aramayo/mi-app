import React from 'react';
const Card = ({ titulo, descripcion, imagen, precio = 15000, children }) => {
  return (
    <div className="card">
      <img src={imagen} alt={titulo} className="card-imagen" />
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <p><strong>Precio:</strong> ${precio}</p>
      {}
      <div className="card-extra">
        {children}
      </div>
    </div>
  );
};

export default Card;