import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Login from "./screens/login";
import ListaProductos from "./screens/listaproductos";
import Escanear from "./screens/escanear";
import Comprar from "./screens/comprar";
import { AtuhProvider } from "./components/AuthContext";
import { Incio } from "./screens/inicio";
import { Cuenta } from "./screens/Cuenta";
import { NoAutorizado } from "./screens/NoAutorizado";
import { colores } from "./globalStyles";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
export default function App() {
  const productosStack = () => {
    return (
      <Stack.Navigator initialRouteName="ListadoProductos">
        <Stack.Screen
          options={{ headerShown: false }}
          name="ListadoProductos"
          component={ListaProductos}
        />
        <Stack.Screen name="Escanear" component={Escanear} />
        <Stack.Screen name="Comprar" component={Comprar} />
      </Stack.Navigator>
    );
  };

  const TabNavigator = () => {
    return (
      <Tab.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colores.tabBar,
          },
          tabBarLabelStyle: {
            fontSize: 20,
            fontWeight: 900,
          },
          tabBarInactiveTintColor: colores.tabIconInactive,
          tabBarActiveTintColor: colores.tabIconActive,
        }}
      >
        <Tab.Screen name="Inicio" component={Incio} />
        <Tab.Screen
          options={{
            tabBarStyle: {
              display: "none",
            },
            tabBarItemStyle: {
              display: "none",
            },
          }}
          name="Login"
          component={Login}
        />
        <Tab.Screen
          options={{
            tabBarStyle: {
              display: "none",
            },
            tabBarItemStyle: {
              display: "none",
            },
          }}
          name="NoAutorizado"
          component={NoAutorizado}
        />
        <Tab.Screen name="Productos" component={productosStack} />
        <Tab.Screen name="Cuenta" component={Cuenta} />
      </Tab.Navigator>
    );
  };

  return (
    <AtuhProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </AtuhProvider>
  );
}
