import React, { useState } from 'react';
import Card from './Card';
const productosAlmacenados = [
  { id: 1, nombre: 'Pantalón deportivo', precio: 15000, categoria: 'Ropa', enStock: true, imagen: 'https://via.placeholder.com/150' },
  { id: 2, nombre: 'Campera deportiva', precio: 35000, categoria: 'Ropa', enStock: false, imagen: 'https://via.placeholder.com/150' },
  { id: 3, nombre: 'Camiseta  Argentina', precio: 20000, categoria: 'Ropa', enStock: true, imagen: 'https://via.placeholder.com/150' },
  { id: 4, nombre: 'Buzo', precio: 18000, categoria: 'Ropa', enStock: true, imagen: 'https://via.placeholder.com/150' },
  { id: 5, nombre: 'Zapatillas ', precio: 45000, categoria: 'Calzado', enStock: false, imagen: 'https://via.placeholder.com/150' },
  { id: 6, nombre: 'Gorra ', precio: 10000, categoria: 'Accesorios', enStock: true, imagen: 'https://via.placeholder.com/150' }
];

const ProductList = () => {
  const [categoriaFiltrada, setCategoriaFiltrada] = useState('Todas');
  const [soloEnStock, setSoloEnStock] = useState(false);
  const productosFiltrados = productosAlmacenados.filter((producto) => {
    const coincideCategoria = categoriaFiltrada === 'Todas' || producto.categoria === categoriaFiltrada;
    const coincideStock = !soloEnStock || producto.enStock;
    return coincideCategoria && coincideStock;
  });

  return (
    <div className="product-list-container">
      <h2>Lista de Productos</h2>

      {}
      <div className="filters-section">
        {}
        <div className="filter-item">
          <label htmlFor="category-select">Filtrar por Categoría: </label>
          <select
            id="category-select"
            value={categoriaFiltrada}
            onChange={(e) => setCategoriaFiltrada(e.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="Ropa">Ropa</option>
            <option value="Calzado">Calzado</option>
            <option value="Accesorios">Accesorios</option>
          </select>
        </div>

        {}
        <div className="filter-item checkbox-item">
          <input
            type="checkbox"
            id="stock-checkbox"
            checked={soloEnStock}
            onChange={(e) => setSoloEnStock(e.target.checked)}
          />
          <label htmlFor="stock-checkbox">Solo en stock</label>
        </div>
      </div>

      {}
      <div className="products-grid">
        {productosFiltrados.length === 0 ? (
          <p className="no-products-msg">No hay productos que coincidan con los filtros seleccionados.</p>
        ) : (
          productosFiltrados.map((producto) => (
            <Card
              key={producto.id}
              titulo={producto.nombre}
              descripcion={`Categoría: ${producto.categoria}`}
              imagen={producto.imagen}
              precio={producto.precio}
            >
              <span className={`badge ${producto.enStock ? 'stock-yes' : 'stock-no'}`}>
                {producto.enStock ? 'Disponible' : 'Sin Stock'}
              </span>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;