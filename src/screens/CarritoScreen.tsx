import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { ItemCarrito } from '../types';
import { obtenerImagen } from '../utils/imagenes';

interface CarritoScreenProps {
  carrito: ItemCarrito[];
  precioTotal: number;
  onVolver: () => void;
  onCambiarCantidad: (id: string, cambio: number) => void;
  onEliminar: (id: string) => void;
  onVaciar: () => void;
  onProcesarPago: () => void;
}

export const CarritoScreen: React.FC<CarritoScreenProps> = ({
  carrito,
  precioTotal,
  onVolver,
  onCambiarCantidad,
  onEliminar,
  onVaciar,
  onProcesarPago,
}) => (
  <View style={{ flex: 1 }}>
    <View style={{ paddingHorizontal: 12, paddingTop: 10 }}>
      <TouchableOpacity style={styles.backBtn} onPress={onVolver}>
        <Text style={styles.backBtnText}>← Seguir comprando</Text>
      </TouchableOpacity>
    </View>

    <FlatList
      data={carrito}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={<Text style={styles.emptyText}>El carrito está actualmente vacío.</Text>}
      renderItem={({ item }) => (
        <View style={styles.cartItem}>
          <Image source={obtenerImagen(item.imagen)} style={styles.itemImage} />
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item.nombre}</Text>
            <Text style={{ color: '#a855f7', fontWeight: 'bold' }}>
              {(item.precio * item.cantidad).toFixed(2)} €
            </Text>
          </View>
          <View style={styles.qtyContainer}>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => onCambiarCantidad(item.id, -1)}>
              <Text style={{ color: '#fff' }}>-</Text>
            </TouchableOpacity>
            <Text style={{ marginHorizontal: 8, color: '#fff' }}>{item.cantidad}</Text>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => onCambiarCantidad(item.id, 1)}>
              <Text style={{ color: '#fff' }}>+</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.deleteBtn} onPress={() => onEliminar(item.id)}>
            <Text style={{ color: '#fff' }}>✕</Text>
          </TouchableOpacity>
        </View>
      )}
    />

    {carrito.length > 0 && (
      <View style={styles.cartFooter}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Gastos de envío:</Text>
          <Text style={{ color: precioTotal >= 50 ? '#22c55e' : '#f3e8ff', fontWeight: 'bold' }}>
            {precioTotal >= 50 ? '¡GRATIS!' : '4.99 €'}
          </Text>
        </View>

        <Text style={styles.totalText}>
          Total a pagar: {(precioTotal + (precioTotal >= 50 ? 0 : 4.99)).toFixed(2)} €
        </Text>

        <TouchableOpacity style={styles.checkoutBtn} onPress={onProcesarPago}>
          <Text style={styles.checkoutBtnText}>💳 PROCESAR PAGO</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.clearBtn} onPress={onVaciar}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Vaciar Carrito</Text>
        </TouchableOpacity>
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  backBtn: { marginBottom: 10, paddingVertical: 6 },
  backBtnText: { color: '#c084fc', fontSize: 14, fontWeight: 'bold' },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#a799c3' },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#1a1528',
    padding: 12,
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2e2342',
  },
  itemImage: { width: 40, height: 40, marginRight: 10, borderRadius: 4 },
  cardTitle: { fontWeight: 'bold', fontSize: 15, color: '#f3e8ff' },
  qtyContainer: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10 },
  qtyBtn: { backgroundColor: '#3b2d54', padding: 5, borderRadius: 5, width: 25, alignItems: 'center' },
  deleteBtn: { backgroundColor: '#dc3545', padding: 8, borderRadius: 5 },
  cartFooter: { padding: 20, backgroundColor: '#1a1528', borderTopWidth: 1, borderColor: '#3b2d54' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { color: '#a799c3', fontSize: 14 },
  totalText: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#f3e8ff' },
  checkoutBtn: {
    backgroundColor: '#22c55e',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 8,
  },
  checkoutBtnText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  clearBtn: { backgroundColor: '#dc3545', padding: 12, borderRadius: 8, alignItems: 'center' },
});