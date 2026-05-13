import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, Image, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { colores } from '../globalStyles';
export default function Escanear({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={[{ textAlign: 'center', marginBottom: 10 }, styles.titulo]}>Necesitamos permiso de cámara</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }) => {
    setScanned(true);
    // Pasamos el ID que leyó el QR a la pantalla de compra
    navigation.navigate('Comprar', { idLeido: data });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.regresar} onPress={() => navigation.navigate("ListadoProductos")}>
        <Image source={require('../assets/icons/regresar.png')} style={styles.img} />
      </TouchableOpacity>
      <CameraView
        onBarcodeScanned={handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  regresar: {
    backgroundColor: '#ffffff56',
    borderRadius: 999,
    padding: 10,
    zIndex: 999,
    justifyContent: 'center',
    position: 'absolute',
    right: 10,
    top: 10
  },
  img: {
    height: 40,
    width: 40
  },
  button: {
    backgroundColor: colores.buttonPrimary,
    padding: 15,
    margin: 10,
    borderRadius: 8,
    alignItems: 'center',
    height: 70,
    width: 'full',
    justifyContent: 'center',
    alignContent: 'center',
    elevation: 10,
  },
  buttonText: {
    color: colores.buttonPrimaryText,
    fontSize: 30,
    textAlign: 'center',
  },
  titulo: {
    color: colores.textPrimary,
    fontSize: 32,
    marginBottom: 30
  },
});