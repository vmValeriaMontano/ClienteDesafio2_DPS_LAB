import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { PRODUCTOS_MOCK, actualizarStock } from '../datos/datos';

export default function Comprar({ route, navigation }) {
  const { idLeido } = route.params;
  const producto = PRODUCTOS_MOCK.find(p => p.id === idLeido);
  const [cantidad, setCantidad] = useState('1');

  const handleConfirmar = () => {
    const resultado = actualizarStock(idLeido, parseInt(cantidad));
    
    if (resultado.exito) {
      Alert.alert("Éxito", "Stock actualizado correctamente");
      navigation.navigate('ListaProductos'); // Al volver, la lista se refrescará
    } else {
      Alert.alert("Error", resultado.mensaje);
    }
  };

  if (!producto) {
    return (
      <View style={styles.container}>
        <Text>Producto {idLeido} no encontrado.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{producto.nombre}</Text>
        <Text style={styles.descripcion}>Descripción: {producto.descripcion}</Text>
        <Text style={styles.stock}>Disponible: {producto.stock}</Text>
        <Text style={styles.precio}>Precio: {producto.precio}</Text>
        <TextInput 
          style={styles.input}
          keyboardType="numeric"
          value={cantidad}
          onChangeText={setCantidad}
        />
        <TouchableOpacity style={styles.btn} onPress={handleConfirmar}>
          <Text style={styles.btnText}>REGISTRAR SALIDA</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  card: { backgroundColor: '#fff', padding: 25, borderRadius: 15, elevation: 5 },
  title: { fontSize: 22, fontWeight: 'bold' },
  stock: { fontSize: 18, color: '#28a745' },
  precio: { fontSize: 25, fontWeight: 'bold', color: '#354bdc' },
  input: { borderBottomWidth: 1, marginVertical: 20, fontSize: 18 },
  btn: { backgroundColor: '#dc3545', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  descripcion: { fontSize: 16, color: '#666', marginVertical: 10 }
});