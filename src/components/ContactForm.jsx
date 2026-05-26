import React, { useState } from 'react';
const ContactForm = () => {
  // (a) Campos controlados con useState
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const alEnviar = (e) => {
    e.preventDefault();
    console.log('Datos enviados:', { nombre, email, mensaje });
    alert('Formulario enviado con éxito (revisá la consola)');
  };
  const botonDeshabilitado = !nombre.trim() || !email.trim() || !mensaje.trim();
  return (
    <div className="form-container">
      <h3>Formulario de Contacto</h3>
      
      <form onSubmit={alEnviar}>
        <div className="form-group">
          <label>Nombre:</label>
          <input 
            type="text" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label>Mensaje:</label>
          <textarea 
            value={mensaje} 
            onChange={(e) => setMensaje(e.target.value)} 
          />
        </div>

        <button type="submit" disabled={botonDeshabilitado}>
          Enviar Mensaje
        </button>
      </form>

      {}
      <div className="live-preview">
        <h4>Vista previa en tiempo real:</h4>
        <p><strong>Nombre:</strong> {nombre || '...'}</p>
        <p><strong>Email:</strong> {email || '...'}</p>
        <p><strong>Mensaje:</strong> {mensaje || '...'}</p>
      </div>
    </div>
  );
};

export default ContactForm; 