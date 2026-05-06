import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import ListaProductos from './screens/listaproductos';
import Escanear from './screens/escanear';
import Comprar from './screens/comprar';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="ListaProductos" // Inicia directo aquí
        screenOptions={{
          headerStyle: { backgroundColor: '#28a745' },
          headerTintColor: '#fff',
        }}
      >
        <Stack.Screen 
          name="ListaProductos" 
          component={ListaProductos} 
          options={{ title: 'Mi Inventario' }} 
        />
        <Stack.Screen name="Escanear" component={Escanear} />
        <Stack.Screen name="Comprar" component={Comprar} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}