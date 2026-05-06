import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

export default function Login({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      // Consumir endpoint de autenticación 
      const response = await axios.post('http://TU_IP_LOCAL:3000/login', { usuario, password });
      
      // Almacenar token de forma segura 
      await SecureStore.setItemAsync('userToken', response.data.token);
      
      navigation.replace('ListaProductos');
    } catch (error) {
      // Manejo de credenciales incorrectas o errores de conexión
      Alert.alert("Error de Acceso", "Usuario o contraseña inválidos");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventario Inteligente</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Usuario" 
        onChangeText={setUsuario} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Contraseña" 
        secureTextEntry 
        onChangeText={setPassword} 
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Iniciar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: '#007bff', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});