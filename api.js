import axios from "axios";
import * as SecureStore from 'expo-secure-store';

export const login = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 5000,
});

export const peticionesAuth = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 5000,
});

peticionesAuth.interceptors.request.use(async config => {
    const jwt = await obtenerToken()
    if(jwt){
        config.headers.set("Authorization", `Bearer ${jwt}`)
    }
    return config
})

const obtenerToken = async () => {
  const jwt = await SecureStore.getItemAsync("userToken");
  return jwt
};
