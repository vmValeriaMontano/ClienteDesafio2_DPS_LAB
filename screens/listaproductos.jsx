import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity, Alert, Image, ScrollView } from 'react-native';
import { PRODUCTOS_MOCK } from '../datos/datos'; // Importamos la fuente única
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useAuth } from '../components/AuthContext';
import { ProductoCard } from '../components/productoCard';
import { peticionesAuth } from '../api';
import { colores } from '../globalStyles';

export default function ListaProductos({ navigation }) {
  const { obtenerToken, tokenValido } = useAuth()
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState()
  const [error, setError] = useState()

  // Esto hace que cada vez que regreses a esta pantalla, se refresque la lista
  useEffect(() => {
    const focusListener = navigation.addListener('focus', async () => {
      validarSesion()
      cargarDatos()
      setError(null)
    })
    return focusListener
  }, [navigation]);

  const cargarDatos = async () => {
    setCargando(true)
    await peticionesAuth.get("/api/productos")
      .then(res => {
        setProductos(res.data)
      })
      .catch(error => {
        if (!error.response) {
          setError("Problemas de conexion")
        }
        if (error.response.status === 403) {
          setError("No posee autorización")
        }
      });
    setCargando(false)
  }

  const elegirProducto = (id) => {
    navigation.navigate('Comprar', { idLeido: id });
  }

  const validarSesion = async () => {
    const valido = await tokenValido()

    if (!valido) {
      navigation.navigate("NoAutorizado")
    }
  }

  const handleBuscar = async (nombre) => {
    await peticionesAuth.get(`/api/productos?nombre=${nombre}`)
      .then(res => {
        setProductos(res.data)
      })
      .catch(error => {
        if (!error.response) {
          setError("Problemas de conexion")
        }
        if (error.response.status === 403) {
          setError("No posee autorización")
        }
      });
  }

  if (cargando) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Cargando productos</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>{error}</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Productos</Text>
      <TextInput
        placeholder='Buscar producto'
        style={styles.input}
        onChangeText={(texto) => handleBuscar(texto)}
      />
      <TouchableOpacity style={styles.qr} onPress={() => navigation.navigate("Escanear")}>
        <Image source={require("../assets/icons/qr.png")} style={styles.img} />
      </TouchableOpacity>
      <ScrollView style={styles.scroll}>
        {productos ?
          productos.map((producto) => (
            <ProductoCard key={producto.id} item={producto} elegirProducto={elegirProducto} />
          ))
          :
          <Text>No hay productos</Text>}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 50,
    backgroundColor: colores.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: colores.inputBackground,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colores.inputBorder
  },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 10, elevation: 3, width: 'full' },
  name: { fontSize: 25, fontWeight: 'bold' },
  qr: {
    backgroundColor: colores.buttonSecondary,
    height: 70,
    width: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 999,
    zIndex: 9999,
    right: 10,
    bottom: 20,
    position: 'absolute',
  },
  scroll: {
    width: '100%',
    height: '100%'
  },
  titulo: {
    color: colores.textPrimary,
    fontSize: 32,
    marginBottom: 30
  },
  img: {
    height: 40,
    width: 40
  },
  des: { fontSize: 16, color: '#094a9a', fontWeight: 'bold' },
  info: { fontSize: 18, color: '#12abe3' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#28a745', padding: 20, borderRadius: 50 }
});