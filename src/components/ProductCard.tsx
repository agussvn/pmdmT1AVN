import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Producto } from '../types';
import { obtenerImagen } from '../utils/imagenes';

interface ProductCardProps {
  producto: Producto;
  esFavorito: boolean;
  onSeleccionar: (producto: Producto) => void;
  onToggleFavorito: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  producto,
  esFavorito,
  onSeleccionar,
  onToggleFavorito,
}) => (
  <TouchableOpacity style={styles.card} onPress={() => onSeleccionar(producto)}>
    <Image source={obtenerImagen(producto.imagen)} style={styles.cardImage} />
    <View style={{ flex: 1 }}>
      <View style={styles.titleRow}>
        <Text style={[styles.cardTitle, { flex: 1 }]}>{producto.nombre}</Text>
        <TouchableOpacity onPress={() => onToggleFavorito(producto.id)} style={{ paddingLeft: 6 }}>
          <Text style={{ fontSize: 18 }}>{esFavorito ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.badgeSeccion}>
        Sección: {producto.seccion.toUpperCase()} • {producto.plataforma}
      </Text>
      <Text style={styles.cardDesc} numberOfLines={2}>
        {producto.descripcion}
      </Text>
      <Text style={styles.cardPrice}>{producto.precio.toFixed(2)} €</Text>

      {producto.stock === 0 ? (
        <Text style={styles.lowStockBadge}>❌ Agotado</Text>
      ) : (
        producto.stock <= 3 && (
          <Text style={styles.lowStockBadge}>⚠️ ¡Últimas {producto.stock} unidades!</Text>
        )
      )}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#1a1528',
    marginHorizontal: 10,
    marginVertical: 5,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2e2342',
  },
  cardImage: { width: 70, height: 70, marginRight: 10, borderRadius: 5 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontWeight: 'bold', fontSize: 15, color: '#f3e8ff' },
  badgeSeccion: { color: '#c084fc', fontWeight: '600', fontSize: 11, marginVertical: 2 },
  cardDesc: { color: '#a799c3', fontSize: 12 },
  cardPrice: { fontWeight: 'bold', color: '#a855f7', marginTop: 4 },
  lowStockBadge: { color: '#ef4444', fontSize: 11, fontWeight: 'bold', marginTop: 4 },
});