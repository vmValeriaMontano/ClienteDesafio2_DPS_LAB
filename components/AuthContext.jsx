import { createContext, useContext, useEffect, useRef, useState } from "react"
import * as SecureStore from 'expo-secure-store';
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext()

export function AtuhProvider({ children }) {

    const saludar = () => {
        console.log("hola")
    }

    const obtenerToken = async () => {
        try {
            const jwt = await SecureStore.getItemAsync('userToken')
            return jwt
        } catch (e) {
            console.log(e)
        }

    }

    const obtenerDatosJwt = async () => {
        const jwt = await obtenerToken()

        if (!jwt) {
            return false
        }
        return jwtDecode(jwt)
    }

    const tokenValido = async () => {

        const jwtDecodificado = await obtenerDatosJwt()
        const tiempoActual = Date.now() / 1000;
        console.log(jwtDecodificado.exp)
        console.log(tiempoActual)
        return tiempoActual < jwtDecodificado.exp
    }

    const cerrarSesion = async () => {
        try {
            await SecureStore.deleteItemAsync('userToken')
        } catch (e) {
            console.log(e)
        }
    }

    const obtenerUsuario = async () => {
        const jwt = await obtenerDatosJwt();
        return jwt.sub
    }
    return (
        <AuthContext.Provider value={{ obtenerToken, tokenValido, obtenerUsuario, cerrarSesion }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)