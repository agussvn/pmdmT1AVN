import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, StatusBar, Alert } from 'react-native';

import productosData from './src/data/productos.json';
import { Producto, ItemCarrito } from './src/types';
import { Header } from './src/components/Header';
import { CatalogoScreen } from './src/screens/CatalogoScreen';
import { DetalleScreen } from './src/screens/DetalleScreen';
import { CarritoScreen } from './src/screens/CarritoScreen';

export default function App() {
  const [pantallaActual, setPantallaActual] = useState<'principal' | 'detalle' | 'carrito'>('principal');
  const [busqueda, setBusqueda] = useState<string>('');
  const [productos, setProductos] = useState<Producto[]>(productosData);
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('TODOS');
  const [favoritos, setFavoritos] = useState<string[]>([]);

  const toggleFavorito = (id: string) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const ejecutarBusqueda = () => {
    const texto = busqueda.toLowerCase().trim();
    if (texto === '') {
      setProductos(productosData);
    } else {
      const filtrados = productosData.filter(
        (p) =>
          p.nombre.toLowerCase().includes(texto) ||
          p.descripcion.toLowerCase().includes(texto) ||
          p.plataforma.toLowerCase().includes(texto) ||
          p.seccion.toLowerCase().includes(texto) ||
          p.categoria.toLowerCase().includes(texto)
      );
      setProductos(filtrados);
    }
  };

  const filtrarPorCategoria = (cat: string) => {
    setCategoriaSeleccionada(cat);
    if (cat === 'TODOS') {
      setProductos(productosData);
    } else {
      setProductos(
        productosData.filter(
          (p) => p.seccion.toUpperCase() === cat || p.categoria.toUpperCase() === cat
        )
      );
    }
  };

  const agregarAlCarrito = (producto: Producto) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
    Alert.alert('¡Añadido!', `${producto.nombre} se ha añadido al carrito.`);
  };

  const cambiarCantidad = (id: string, cambio: number) => {
    setCarrito((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nuevaCantidad = item.cantidad + cambio;
          return nuevaCantidad > 0 ? { ...item, cantidad: nuevaCantidad } : item;
        }
        return item;
      })
    );
  };

  const eliminarDelCarrito = (id: string) => {
    Alert.alert('Confirmar eliminación', '¿Seguro que deseas eliminar este producto del carrito?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => setCarrito((prev) => prev.filter((item) => item.id !== id)),
      },
    ]);
  };

  const vaciarCarrito = () => {
    if (carrito.length === 0) return;
    Alert.alert('Confirmar vaciado', 'Seguro que deseas vaciar todo el carrito?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Vaciar',
        style: 'destructive',
        onPress: () => setCarrito([]),
      },
    ]);
  };

  const precioTotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const totalUnidades = carrito.reduce((a, b) => a + b.cantidad, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1528" />

      <Header
        totalUnidades={totalUnidades}
        onIrPrincipal={() => setPantallaActual('principal')}
        onIrCarrito={() => setPantallaActual('carrito')}
      />

      {pantallaActual === 'principal' && (
        <CatalogoScreen
          productos={productos}
          busqueda={busqueda}
          onCambiarBusqueda={setBusqueda}
          onEjecutarBusqueda={ejecutarBusqueda}
          categoriaSeleccionada={categoriaSeleccionada}
          onFiltrarCategoria={filtrarPorCategoria}
          favoritos={favoritos}
          onToggleFavorito={toggleFavorito}
          onSeleccionarProducto={(prod) => {
            setProductoSeleccionado(prod);
            setPantallaActual('detalle');
          }}
        />
      )}

      {pantallaActual === 'detalle' && productoSeleccionado && (
        <DetalleScreen
          producto={productoSeleccionado}
          esFavorito={favoritos.includes(productoSeleccionado.id)}
          onVolver={() => setPantallaActual('principal')}
          onToggleFavorito={toggleFavorito}
          onAgregarAlCarrito={agregarAlCarrito}
        />
      )}

      {pantallaActual === 'carrito' && (
        <CarritoScreen
          carrito={carrito}
          precioTotal={precioTotal}
          onCambiarCantidad={cambiarCantidad}
          onEliminar={eliminarDelCarrito}
          onVaciar={vaciarCarrito}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0c1b', paddingTop: 30 },
});