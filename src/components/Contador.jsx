import React, { useState } from 'react';
const Contador = () => {
  const [count, setCount] = useState(0);
  const sumar = () => setCount(count + 1);
  const restar = () => {
    if (count > 0) setCount(count - 1);
  };
  const resetear = () => setCount(0);
  const colorNumero = count > 0 ? 'green' : 'red';

  return (
    <div className="contador-container">
      <h3>Contador Interactivo</h3>
      
      {}
      <h1 className="contador-numero" style={{ color: colorNumero }}>
        {count}
      </h1>

      <div className="contador-botones">
        {}
        <button onClick={sumar}>+1</button>

        {}
        <button onClick={restar} disabled={count === 0}>
          -1
        </button>

        {}
        <button onClick={resetear} className="btn-reset">Reset</button>
      </div>
    </div>
  );
};

export default Contador;