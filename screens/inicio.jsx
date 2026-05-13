import { TouchableOpacity, View, Text, StyleSheet, Image } from "react-native";
import { useAuth } from "../components/AuthContext";
import { useEffect, useState } from "react";
import { colores } from "../globalStyles";

export function Incio({ navigation }) {
    const { obtenerUsuario } = useAuth()

    const [usuario, setUsuario] = useState()

    useEffect(() => {
        const focusListener = navigation.addListener('focus', () => {
            setUsuario(obtenerUsuario())
        })
        return focusListener
    }, [navigation])

    return (
        <View style={styles.container}>
            <Text style={styles.titulo} >Bienvenido/a {usuario}</Text>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Productos")}>
                <Image source={require("../assets/icons/inventario.png")} style={styles.img} />
                <Text style={styles.buttonText}>Productos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Cuenta")}>
                <Image source={require("../assets/icons/cuenta.png")} style={styles.img} />
                <Text style={styles.buttonText}>Cuenta</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        alignItems: 'center',
        backgroundColor: colores.background
    },
    button: {
        backgroundColor: colores.buttonPrimary,
        padding: 15,
        margin: 10,
        borderRadius: 8,
        alignItems: 'center',
        height: 220,
        width: 200,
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
    img: {
        width: 100,
        height: 100
    }
});