import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, FlatList, StyleSheet } from 'react-native';
import { Producto } from '../types';
import { ProductCard } from '../components/ProductCard';

interface CatalogoScreenProps {
  productos: Producto[];
  busqueda: string;
  onCambiarBusqueda: (texto: string) => void;
  onEjecutarBusqueda: () => void;
  categoriaSeleccionada: string;
  onFiltrarCategoria: (cat: string) => void;
  favoritos: string[];
  onToggleFavorito: (id: string) => void;
  onSeleccionarProducto: (producto: Producto) => void;
}

export const CatalogoScreen: React.FC<CatalogoScreenProps> = ({
  productos,
  busqueda,
  onCambiarBusqueda,
  onEjecutarBusqueda,
  categoriaSeleccionada,
  onFiltrarCategoria,
  favoritos,
  onToggleFavorito,
  onSeleccionarProducto,
}) => (
  <View style={{ flex: 1 }}>
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar juegos, consolas, PS5..."
        placeholderTextColor="#888"
        value={busqueda}
        onChangeText={onCambiarBusqueda}
      />
      <TouchableOpacity onPress={onEjecutarBusqueda} style={styles.searchBtn}>
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Buscar</Text>
      </TouchableOpacity>
    </View>

    <View style={{ height: 42, marginBottom: 5 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        {['TODOS', 'CONSOLAS', 'PERIFERICOS', 'JUEGOS', 'DIGITAL', 'ACCESORIOS'].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chipBtn, categoriaSeleccionada === cat && styles.chipBtnActive]}
            onPress={() => onFiltrarCategoria(cat)}
          >
            <Text style={[styles.chipText, categoriaSeleccionada === cat && styles.chipTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>

    <FlatList
      data={productos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ProductCard
          producto={item}
          esFavorito={favoritos.includes(item.id)}
          onSeleccionar={onSeleccionarProducto}
          onToggleFavorito={onToggleFavorito}
        />
      )}
    />
  </View>
);

const styles = StyleSheet.create({
  searchContainer: { flexDirection: 'row', padding: 10 },
  searchInput: {
    flex: 1,
    backgroundColor: '#1a1528',
    color: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#3b2d54',
  },
  searchBtn: {
    backgroundColor: '#8b5cf6',
    paddingHorizontal: 15,
    justifyContent: 'center',
    marginLeft: 5,
    borderRadius: 8,
  },
  categoriesContainer: { paddingHorizontal: 10, alignItems: 'center' },
  chipBtn: {
    backgroundColor: '#1a1528',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#3b2d54',
  },
  chipBtnActive: {
    backgroundColor: '#8b5cf6',
    borderColor: '#c084fc',
  },
  chipText: { color: '#a799c3', fontSize: 12, fontWeight: '600' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
});