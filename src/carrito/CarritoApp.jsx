import React from 'react';
import { useCarrito } from './useCarrito';
import './CarritoApp.css';


const TarjetaProducto = ({ producto, cantidadEnCarrito, onAgregar }) => (
  <div className="tarjeta-producto">
    <img src={producto.imagen} alt={producto.nombre} className="producto-imagen" />
    <h3>{producto.nombre}</h3>
    <p className="categoria">{producto.categoria}</p>
    <p className="precio">QUE{producto.precio}</p>
    <button onClick={() => onAgregar(producto.id)}>
      Agregar {cantidadEnCarrito > 0 && `(${cantidadEnCarrito})`}
    </button>
  </div>
);

const ItemCarrito = ({ item, onAumentar, onDisminuir, onEliminar }) => (
  <div className="item-carrito">
    <div className="info">
      <strong>{item.nombre}</strong> - QUE{item.precio}
    </div>
    <div className="acciones">
      <button onClick={() => onDisminuir(item.id)}>-</button>
      <span>{item.cantidad}</span>
      <button onClick={() => onAumentar(item.id)}>+</button>
      <button onClick={() => onEliminar(item.id)} className="eliminar">🗑️</button>
    </div>
    <div className="subtotal">Subtotal: QUE{item.subtotal}</div>
  </div>
);

const ResumenCarrito = ({ subtotal, impuestos, total }) => (
  <div className="resumen-carrito">
    <h3>Resumen</h3>
    <p>Subtotal: QUE{subtotal}</p>
    <p>Impuestos (12%): QUE {impuestos}</p>
    <p className="total">Total: QUE {total}</p>
  </div>
);

const CarritoApp = () => {
  const {
    productosFiltrados,
    categorias,
    terminoBusqueda,
    categoriaSeleccionada,
    carrito,
    setTerminoBusqueda,
    setCategoriaSeleccionada,
    obtenerCantidadEnCarrito,
    agregarAlCarrito,
    aumentarCantidad,
    disminuirCantidad,
    eliminarDelCarrito
  } = useCarrito();

  return (
    <div className="carrito-app">
      <h1>Tienda de Productos</h1>

      <div className="filtros">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={terminoBusqueda}
          onChange={(e) => setTerminoBusqueda(e.target.value)}
        />
        <select value={categoriaSeleccionada} onChange={(e) => setCategoriaSeleccionada(e.target.value)}>
          {categorias.map(cat => (
            <option key={cat || 'todas'} value={cat}>
              {cat || 'Todas las categorías'}
            </option>
          ))}
        </select>
      </div>

      <div className="productos-grid">
        {productosFiltrados.length === 0 ? (
          <p>No hay productos que coincidan con los filtros.</p>
        ) : (
          productosFiltrados.map(producto => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              cantidadEnCarrito={obtenerCantidadEnCarrito(producto.id)}
              onAgregar={agregarAlCarrito}
            />
          ))
        )}
      </div>

      <div className="carrito-seccion">
        <h2>Carrito de Compras</h2>
        {carrito.items.length === 0 ? (
          <p>El carrito está vacío.</p>
        ) : (
          <>
            <div className="carrito-lista">
              {carrito.items.map(item => (
                <ItemCarrito
                  key={item.id}
                  item={item}
                  onAumentar={aumentarCantidad}
                  onDisminuir={disminuirCantidad}
                  onEliminar={eliminarDelCarrito}
                />
              ))}
            </div>
            <ResumenCarrito subtotal={carrito.subtotal} impuestos={carrito.impuestos} total={carrito.total} />
          </>
        )}
      </div>
    </div>
  );
};

export default CarritoApp;