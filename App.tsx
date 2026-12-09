import React, { useState, useEffect, useMemo } from 'react';
import { StyleSheet, StatusBar, Alert, BackHandler } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import productosData from './src/data/productos.json';
import { Producto, ItemCarrito } from './src/types';
import { Header } from './src/components/Header';
import { CatalogoScreen } from './src/screens/CatalogoScreen';
import { DetalleScreen } from './src/screens/DetalleScreen';
import { CarritoScreen } from './src/screens/CarritoScreen';

export default function App() {
  const [pantallaActual, setPantallaActual] = useState<'principal' | 'detalle' | 'carrito'>('principal');
  const [busqueda, setBusqueda] = useState<string>('');
  const [catalogo, setCatalogo] = useState<Producto[]>(productosData);
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('TODOS');
  const [favoritos, setFavoritos] = useState<string[]>([]);

  useEffect(() => {
    const onBackPress = () => {
      if (pantallaActual !== 'principal') {
        setPantallaActual('principal');
        return true;
      }
      return false;
    };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [pantallaActual]);

  const toggleFavorito = (id: string) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const productosFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();
    return catalogo.filter((p) => {
      const cumpleCategoria =
        categoriaSeleccionada === 'TODOS'
          ? true
          : categoriaSeleccionada === 'FAVORITOS'
          ? favoritos.includes(p.id)
          : p.seccion.toUpperCase() === categoriaSeleccionada ||
            p.categoria.toUpperCase() === categoriaSeleccionada;

      const cumpleTexto =
        texto === '' ||
        p.nombre.toLowerCase().includes(texto) ||
        p.descripcion.toLowerCase().includes(texto) ||
        p.plataforma.toLowerCase().includes(texto) ||
        p.seccion.toLowerCase().includes(texto) ||
        p.categoria.toLowerCase().includes(texto);

      return cumpleCategoria && cumpleTexto;
    });
  }, [catalogo, busqueda, categoriaSeleccionada, favoritos]);

  const agregarAlCarrito = (producto: Producto) => {
    if (producto.stock <= 0) {
      Alert.alert('Sin stock', 'Este producto está agotado actualmente.');
      return;
    }
    const enCarrito = carrito.find((item) => item.id === producto.id);
    if (enCarrito && enCarrito.cantidad >= producto.stock) {
      Alert.alert('Límite de stock', `Solo hay ${producto.stock} unidades disponibles.`);
      return;
    }
    setCarrito((prev) =>
      enCarrito
        ? prev.map((item) => (item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item))
        : [...prev, { ...producto, cantidad: 1 }]
    );
    Alert.alert('¡Añadido!', `${producto.nombre} se ha añadido al carrito.`);
  };

  const cambiarCantidad = (id: string, cambio: number) => {
    setCarrito((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nuevaCantidad = item.cantidad + cambio;
          if (nuevaCantidad > item.stock) {
            Alert.alert('Límite de stock', `Máximo ${item.stock} unidades disponibles.`);
            return item;
          }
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
    Alert.alert('Confirmar vaciado', '¿Seguro que deseas vaciar todo el carrito?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Vaciar', style: 'destructive', onPress: () => setCarrito([]) },
    ]);
  };

  const procesarPago = () => {
    Alert.alert(
      'Confirmar compra',
      `Se realizará un cargo de ${(precioTotal + (precioTotal >= 50 ? 0 : 4.99)).toFixed(2)} €.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Pagar ahora',
          onPress: () => {
            setCatalogo((prev) =>
              prev.map((prod) => {
                const comprado = carrito.find((item) => item.id === prod.id);
                return comprado ? { ...prod, stock: Math.max(0, prod.stock - comprado.cantidad) } : prod;
              })
            );
            setCarrito([]);
            setPantallaActual('principal');
            Alert.alert('¡Pedido realizado!', 'Gracias por tu compra en Neon Gaming Store.');
          },
        },
      ]
    );
  };

  const precioTotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const totalUnidades = carrito.reduce((a, b) => a + b.cantidad, 0);
  const detalleActual = productoSeleccionado
    ? catalogo.find((p) => p.id === productoSeleccionado.id) || productoSeleccionado
    : null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1528" />

        <Header
          totalUnidades={totalUnidades}
          onIrPrincipal={() => setPantallaActual('principal')}
          onIrCarrito={() => setPantallaActual('carrito')}
        />

        {pantallaActual === 'principal' && (
          <CatalogoScreen
            productos={productosFiltrados}
            busqueda={busqueda}
            onCambiarBusqueda={setBusqueda}
            categoriaSeleccionada={categoriaSeleccionada}
            onFiltrarCategoria={setCategoriaSeleccionada}
            favoritos={favoritos}
            onToggleFavorito={toggleFavorito}
            onSeleccionarProducto={(prod) => {
              setProductoSeleccionado(prod);
              setPantallaActual('detalle');
            }}
          />
        )}

        {pantallaActual === 'detalle' && detalleActual && (
          <DetalleScreen
            producto={detalleActual}
            esFavorito={favoritos.includes(detalleActual.id)}
            onVolver={() => setPantallaActual('principal')}
            onToggleFavorito={toggleFavorito}
            onAgregarAlCarrito={agregarAlCarrito}
          />
        )}

        {pantallaActual === 'carrito' && (
          <CarritoScreen
            carrito={carrito}
            precioTotal={precioTotal}
            onVolver={() => setPantallaActual('principal')}
            onCambiarCantidad={cambiarCantidad}
            onEliminar={eliminarDelCarrito}
            onVaciar={vaciarCarrito}
            onProcesarPago={procesarPago}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0c1b' },
});