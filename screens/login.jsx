import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { login } from '../api';
import { colores } from '../globalStyles';

export default function Login({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [contrasenia, setContrasenia] = useState('');
  const [error, setError] = useState()
  const [iniciando, setIniciando] = useState(false)

  const handleLogin = async () => {

    // Consumir endpoint de autenticación 

    await login.post("/api/auth/login", { usuario, contrasenia })
      .then(async res => {
        setIniciando(true)
        await SecureStore.setItemAsync('userToken', res.data.authToken);
        navigation.navigate('Inicio')
        setUsuario(null)
        setContrasenia(null)
        setError(null)
        setIniciando(false)
      })
      .catch(error => {
        if (!error.response) {
          setError("Problemas de conexion")
        }
        if (error.response.status === 401) {
          setError("Credenciales incorrectas")
        }
      });

  };

  if(iniciando){
    return(
      <View style={styles.container}>
        <Text style={styles.title}>Iniciando sesión</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Inventario Inteligente</Text>
      <TextInput
        value={usuario}
        style={styles.input}
        placeholder="Usuario"
        onChangeText={setUsuario}
      />
      <TextInput
        value={contrasenia}
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        onChangeText={setContrasenia}
      />
      {error ?
        <Text style={styles.validacion}>{error}</Text>
        :
        <></>
      }
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Iniciar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: colores.background },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: colores.inputBackground, padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: colores.inputBorder },
  button: {
    backgroundColor: colores.buttonPrimary,
    padding: 15,
    margin: 10,
    borderRadius: 8,
    alignItems: 'center',
    height: 50,
    width: 'full',
    justifyContent: 'center',
    alignContent: 'center',
    elevation: 10,
  },
  buttonText: {
    color: colores.buttonPrimaryText,
    fontSize: 20,
    textAlign: 'center',
  },
  validacion: { color: colores.error },

});