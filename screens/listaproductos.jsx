import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { PRODUCTOS_MOCK } from '../datos/datos'; // Importamos la fuente única

export default function ListaProductos({ navigation }) {
  const [productos, setProductos] = useState([...PRODUCTOS_MOCK]);

  // Esto hace que cada vez que regreses a esta pantalla, se refresque la lista
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setProductos([...PRODUCTOS_MOCK]);
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.nombre}</Text>
            <Text style={styles.des}>{item.descripcion}</Text>
            <Text style={styles.info}>ID: {item.id}  |  Stock: {item.stock} | Precio: {item.precio}</Text>
          </View>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Escanear')}>
        <Text style={styles.fabText}>ESCANEAR QR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f4f4f4' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 10, elevation: 3 },
  name: { fontSize: 25, fontWeight: 'bold' },
  des: { fontSize: 16, color: '#094a9a', fontWeight: 'bold'},
  info: { fontSize: 18, color: '#12abe3' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#28a745', padding: 20, borderRadius: 50 }
});