import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { PRODUCTOS_MOCK, actualizarStock } from '../datos/datos';
import { peticionesAuth } from '../api';
import axios from 'axios';
import { useAuth } from '../components/AuthContext';
import { colores } from '../globalStyles';

export default function Comprar({ route, navigation }) {
  const { idLeido } = route.params;
  const [producto, setProducto] = useState();
  const [cantidad, setCantidad] = useState();
  const [validacion, setValidacion] = useState()
  const [cargando, setCargando] = useState()
  const [error, setError] = useState()

  const { tokenValido } = useAuth()
  useEffect(() => {
    const focusListener = navigation.addListener('focus', () => {
      validarSesion()
      obtenerProducto()
    })
    return focusListener
  }, [navigation])

  const obtenerProducto = async () => {
    setCargando(true)
    await peticionesAuth.get(`/api/productos/${idLeido}`)
      .then(res => {
        setProducto(res.data)
      })
      .catch(error => {
        if (!error.response) {
          setError("Problemas de conexion")
        }
        switch (error.response.status) {
          case 403:
            setError("No posee autorización")
            break;
          case 404:
            setError("Producto no encontrado")
            break;
        }
      });
    setCargando(false)
  }

  const handleConfirmar = async () => {
    validarSesion()

    if (cantidad > producto.stock) {
      setValidacion("Cantidad de proudcto isuficiente")
      return
    } else if (!Number.isInteger(parseInt(cantidad))) {
      setValidacion("Solo se aceptan enteros")
      return
    } else if (cantidad < 1) {
      setValidacion("Cantidad de producto no valida")
      return
    }

    await peticionesAuth.put(`/api/productos/${idLeido}`, { stock: cantidad })
      .then(res => {
        navigation.navigate("ListadoProductos")
        setValidacion("")
      })
      .catch(error => {
        if (!error.response) {
          setError("Problemas de conexion")
        }
        switch (error.response.status) {
          case 403:
            setError("No posee autorización")
            break;
          case 404:
            setError("Producto no encontrado")
            break;
        }
      });
  };

  const calcualarTotal = () => {
    if (cantidad > producto.stock || !Number.isInteger(cantidad) || cantidad < 1) {
      return 'cantidad invalida'
    } else {
      return `$${cantidad * producto.precio}`
    }
  }

  const validarSesion = async () => {
    const valido = await tokenValido()

    if (!valido) {
      navigation.navigate("NoAutorizado")
    }
  }

  if (cargando) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Cargando producto</Text>
      </View>
    )
  }

  if (!producto) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Producto no encontrado</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Escanear")}>
          <Text style={styles.btnText}>Buscar otro producto</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("ListadoProductos")}>
          <Text style={styles.btnText}>Ver productos</Text>
        </TouchableOpacity>
      </View>
    )
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{error}</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.title}>{producto.nombre}</Text>
        <Text style={styles.descripcion}>{producto.descripcion}</Text>
        <Text style={styles.stock}>Disponible: {producto.stock}</Text>
        <Text style={styles.precio}>Precio: ${producto.precio}</Text>
        <Text style={styles.precio}>Precio: {calcualarTotal()}</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          onChangeText={(c) => setCantidad(Number(c))}
        />
        {validacion ?
          <Text style={styles.validacion}>{validacion}</Text>
          :
          <></>
        }
        <TouchableOpacity style={styles.btn} onPress={handleConfirmar}>
          <Text style={styles.btnText}>REGISTRAR SALIDA</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'flex-start', backgroundColor: colores.background },
  card: { backgroundColor: '#fff', padding: 25 },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', margin: 30 },
  stock: { fontSize: 25, color: colores.info, marginTop: 10 },
  precio: { fontSize: 25, fontWeight: 'bold', color: colores.success, marginTop: 10 },
  validacion: { color: colores.error },
  input: { borderBottomWidth: 1, marginVertical: 10, fontSize: 25 },
  btn: { backgroundColor: colores.buttonPrimary, padding: 15, borderRadius: 10, margin: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  descripcion: { fontSize: 16, color: '#666', marginVertical: 10, textAlign: 'center' }
});