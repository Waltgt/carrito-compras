import { useState, useEffect } from 'react';


const productosData = [
  { id: 1, nombre: 'Laptop Gamer', precio: 1200, categoria: 'Electrónica', imagen: 'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.pacifiko.com%2Fcompras-en-linea%2Fasus-rog-strix-scar-15-gaming-laptop-15-6-240hz-ips-qhd-display-nvidia-geforce-rtx-3070-ti-intel-core-i9-12900h-16gb-ddr5-1tb-ssd-per-key-rgb-keyboard-windows-11-home-g533zw-as94q-black%26pid%3DNTU3YTM1ND%3Fsrsltid%3DAfmBOopgNnh77Zyiy8YZcbSczs_4A-5dyrTaON-vW-q9OqhAwuT97xm0&ved=0CBYQjRxqFwoTCNCz4Ler05QDFQAAAAAdAAAAABAG&opi=89978449' },
  { id: 2, nombre: 'Smartphone', precio: 800, categoria: 'Electrónica', imagen: 'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.pacifiko.com%2Fcompras-en-linea%2Fcelular-apple-iphone-14-6gb-ram-128gb-almacenamiento-color-negro-midnight-liberado%26pid%3DZjk0NjBlZj%3Fsrsltid%3DAfmBOoo0XhmFFwEHzY8SvBV5UVbWuL3j_obdFrVgyBeUe_faY4-HPIeW&ved=0CBYQjRxqFwoTCLDNoMar05QDFQAAAAAdAAAAABAh&opi=89978449' },
  { id: 3, nombre: 'Camiseta Deportiva', precio: 25, categoria: 'Ropa', imagen: 'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.sportline.com.gt%2Fcamiseta-nike-tee-just-do-it-swoosh-de-hombre-camisetas-casual-ar5006-011.html%3Fsrsltid%3DAfmBOoqqlv9YkOeG7_1uK73BT3_S2jGuIOVBlLHhOdfHDg89q0e99q4g&ved=0CBYQjRxqFwoTCNjTptmr05QDFQAAAAAdAAAAABAG&opi=89978449' },
  { id: 4, nombre: 'Zapatillas Running', precio: 60, categoria: 'Ropa', imagen: 'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.anaisonline.com%2Fjr0310_adidas_ftw_adistar_male%2Fp&ved=0CBYQjRxqFwoTCLD3r-ar05QDFQAAAAAdAAAAABAG&opi=89978449' },
  { id: 5, nombre: 'Libro Python', precio: 35, categoria: 'Libros', imagen: 'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.buscalibre.us%2Flibro-python-for-dummies%2F9780471778646%2Fp%2F1802404%3Fsrsltid%3DAfmBOorjqGAoqsLzfyPO95UF12wKwPx0VlYMem-C_9k9DQ86QxfyJZG3&ved=0CBYQjRxqFwoTCIDD-_Cr05QDFQAAAAAdAAAAABAG&opi=89978449' },
  { id: 6, nombre: 'Audífonos Bluetooth', precio: 50, categoria: 'Electrónica', imagen: 'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fistore.gt%2Fproduct%2Fairpods-max-starlight%2F%3Fsrsltid%3DAfmBOopwj0BJMwwkdr4jgSNNAMqZhKcpPyKXcIdOA0J7grdLwotwQac3&ved=0CBYQjRxqFwoTCNjmjfur05QDFQAAAAAdAAAAABAG&opi=89978449' }
];

const STORAGE_KEY = 'carrito_compras';

export const useCarrito = () => {
  const [carrito, setCarrito] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('');


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
  }, [carrito]);


  const categorias = ['', ...new Set(productosData.map(p => p.categoria))];

  const productosFiltrados = productosData.filter(producto => {
    const cumpleBusqueda = producto.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase());
    const cumpleCategoria = categoriaSeleccionada === '' || producto.categoria === categoriaSeleccionada;
    return cumpleBusqueda && cumpleCategoria;
  });

  const obtenerCantidadEnCarrito = (productoId) => {
    const item = carrito.find(item => item.id === productoId);
    return item ? item.cantidad : 0;
  };

  const agregarAlCarrito = (productoId) => {
    setCarrito(prev => {
      const existe = prev.find(item => item.id === productoId);
      if (existe) {
        return prev.map(item =>
          item.id === productoId ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      } else {
        return [...prev, { id: productoId, cantidad: 1 }];
      }
    });
  };

  const aumentarCantidad = (productoId) => {
    setCarrito(prev =>
      prev.map(item =>
        item.id === productoId ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    );
  };

  const disminuirCantidad = (productoId) => {
    setCarrito(prev => {
      const item = prev.find(item => item.id === productoId);
      if (item.cantidad === 1) {
        return prev.filter(item => item.id !== productoId);
      }
      return prev.map(item =>
        item.id === productoId ? { ...item, cantidad: item.cantidad - 1 } : item
      );
    });
  };

  const eliminarDelCarrito = (productoId) => {
    setCarrito(prev => prev.filter(item => item.id !== productoId));
  };

  const obtenerDetallesCarrito = () => {
    const items = carrito.map(item => {
      const producto = productosData.find(p => p.id === item.id);
      return {
        ...item,
        nombre: producto.nombre,
        precio: producto.precio,
        subtotal: producto.precio * item.cantidad
      };
    });

    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const impuestos = subtotal * 0.12; 
    const total = subtotal + impuestos;

    return { items, subtotal, impuestos, total };
  };

  return {
    productosFiltrados,
    categorias,
    terminoBusqueda,
    categoriaSeleccionada,
    carrito: obtenerDetallesCarrito(),
    setTerminoBusqueda,
    setCategoriaSeleccionada,
    obtenerCantidadEnCarrito,
    agregarAlCarrito,
    aumentarCantidad,
    disminuirCantidad,
    eliminarDelCarrito
  };
};