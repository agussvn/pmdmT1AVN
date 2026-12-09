import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Producto } from '../types';
import { obtenerImagen } from '../utils/imagenes';

interface DetalleScreenProps {
  producto: Producto;
  esFavorito: boolean;
  onVolver: () => void;
  onToggleFavorito: (id: string) => void;
  onAgregarAlCarrito: (producto: Producto) => void;
}

export const DetalleScreen: React.FC<DetalleScreenProps> = ({
  producto,
  esFavorito,
  onVolver,
  onToggleFavorito,
  onAgregarAlCarrito,
}) => (
  <ScrollView style={styles.detailContainer}>
    <TouchableOpacity style={styles.backBtn} onPress={onVolver}>
      <Text style={styles.backBtnText}>← Volver al catálogo</Text>
    </TouchableOpacity>

    <Image source={obtenerImagen(producto.imagen)} style={styles.detailImage} />

    <View style={styles.titleRow}>
      <Text style={[styles.detailTitle, { flex: 1 }]}>{producto.nombre}</Text>
      <TouchableOpacity onPress={() => onToggleFavorito(producto.id)}>
        <Text style={{ fontSize: 24 }}>{esFavorito ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
    </View>

    <Text style={styles.detailPrice}>{producto.precio.toFixed(2)} €</Text>
    <Text style={styles.detailLabel}>Sección: {producto.seccion.toUpperCase()}</Text>
    <Text style={styles.detailLabel}>Categoría: {producto.categoria}</Text>
    <Text style={styles.detailLabel}>Plataforma / Tipo: {producto.plataforma}</Text>
    <Text style={styles.detailLabel}>Stock disponible: {producto.stock} unidades</Text>
    <Text style={styles.detailDesc}>{producto.descripcion}</Text>

    <TouchableOpacity
      style={[styles.addCartBtn, producto.stock === 0 && styles.disabledBtn]}
      disabled={producto.stock === 0}
      onPress={() => onAgregarAlCarrito(producto)}
    >
      <Text style={styles.btnText}>
        {producto.stock === 0 ? 'Producto Agotado' : 'Añadir al Carrito'}
      </Text>
    </TouchableOpacity>
  </ScrollView>
);

const styles = StyleSheet.create({
  detailContainer: { padding: 20 },
  backBtn: { marginBottom: 10, paddingVertical: 6 },
  backBtnText: { color: '#c084fc', fontSize: 14, fontWeight: 'bold' },
  detailImage: { width: '100%', height: 180, resizeMode: 'contain' },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  detailTitle: { fontSize: 22, fontWeight: 'bold', marginVertical: 10, color: '#f3e8ff' },
  detailPrice: { fontSize: 20, color: '#a855f7', fontWeight: 'bold' },
  detailLabel: { marginTop: 5, color: '#c4b5fd', fontSize: 14 },
  detailDesc: { marginVertical: 15, fontSize: 14, color: '#d8b4fe' },
  addCartBtn: {
    backgroundColor: '#8b5cf6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  disabledBtn: { backgroundColor: '#4b5563' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});