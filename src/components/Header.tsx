import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

interface HeaderProps {
  totalUnidades: number;
  onIrPrincipal: () => void;
  onIrCarrito: () => void;
}

export const Header: React.FC<HeaderProps> = ({ totalUnidades, onIrPrincipal, onIrCarrito }) => (
  <View style={styles.header}>
    <TouchableOpacity
      style={{ flexDirection: 'row', alignItems: 'center' }}
      onPress={onIrPrincipal}
    >
      <Image
        source={require('../../assets/favicon.png')}
        style={{ width: 28, height: 28, marginRight: 8, borderRadius: 6 }}
      />
      <Text style={styles.navBtn}>Neon Gaming Store</Text>
    </TouchableOpacity>

    <TouchableOpacity onPress={onIrCarrito}>
      <Text style={styles.navBtn}>🛒 Carrito ({totalUnidades})</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#1a1528',
    borderBottomWidth: 1,
    borderBottomColor: '#3b2d54',
  },
  navBtn: { fontSize: 16, fontWeight: 'bold', color: '#c084fc' },
});