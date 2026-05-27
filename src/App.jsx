import React from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import TodoApp from './components/TodoApp';
import Contador from './components/Contador';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      {/* Componente estructural del encabezado */}
      <Header />
      
      {/* Contenedor principal de la aplicación */}
      <main className="main-content">
        
        {/* Consigna 1, 2 y 5: Lista de productos unificada con filtros */}
        <section className="app-section">
          <ProductList />
        </section>

        <hr className="section-divider" />

        {/* Consigna 6: Aplicación de tareas (To-Do App) */}
        <section className="app-section">
          <TodoApp />
        </section>

        <hr className="section-divider" />

        {/* Consigna 3: Contador interactivo */}
        <section className="app-section">
          <Contador />
        </section>

        <hr className="section-divider" />

        {/* Consigna 4: Formulario de contacto controlado con preview */}
        <section className="app-section">
          <ContactForm />
        </section>

      </main>

      {/* Componente estructural del pie de página con año dinámico */}
      <Footer />
    </div>
  );
}

export default App;