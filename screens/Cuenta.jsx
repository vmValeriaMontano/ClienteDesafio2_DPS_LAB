import { useEffect, useState } from "react"
import { useAuth } from "../components/AuthContext"
import { View, Text, Image, StyleSheet, TouchableHighlight } from "react-native";
import { colores } from "../globalStyles";

export function Cuenta({ navigation }) {
    const { obtenerUsuario, cerrarSesion } = useAuth()

    const [usuario, setUsuario] = useState();

    useEffect(() => {
        const focusListener = navigation.addListener('focus', () => {
            setUsuario(obtenerUsuario())
        })
        return focusListener
    }, [navigation])

    const salirSesion = () => {
        cerrarSesion()
        navigation.navigate("Login")
    }
    return (
        <View style={styles.container} >
            <Text style={styles.titulo}>Cuenta</Text>
            <View style={styles.info}>
                <View style={styles.usuario}>
                    <Image source={require("../assets/icons/cuenta.png")} style={styles.img} />
                </View>
                <Text style={styles.titulo}>{usuario}</Text>
            </View>
            <TouchableHighlight style={styles.button} onPress={() => salirSesion()}>
                <Text style={styles.buttonText}>Cerrar sesion</Text>
            </TouchableHighlight>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: colores.background },
    info: {
        width: '100%',
        flexDirection: 'column',
        alignItems: 'center'
    },
    titulo: {
        color: colores.textPrimary,
        fontSize: 32,
        marginBottom: 30
    },
    img: {
        width: 100,
        height: 100
    },
    button: {
        backgroundColor: colores.error,
        padding: 15,
        margin: 10,
        borderRadius: 8,
        alignItems: 'center',
        height: 50,
        width: 200,
        justifyContent: 'center',
        alignContent: 'center',
        elevation: 10,
    },
    buttonText: {
        color: colores.buttonPrimaryText,
        fontSize: 20,
        textAlign: 'center',
    },
    usuario: {
        backgroundColor: colores.buttonPrimary,
        padding: 30,
        margin: 10,
        borderRadius: 999,
        alignItems: 'center'
    },
});