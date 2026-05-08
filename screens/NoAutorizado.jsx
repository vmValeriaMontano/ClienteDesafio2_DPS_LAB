import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colores } from "../globalStyles";
export function NoAutorizado({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Su sesión ha expirado</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Login")} style={styles.button}>
                <Text style={styles.buttonText}>Iniciar sesión</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: colores.background
    },
    title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
    input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
    button: {
        backgroundColor: colores.buttonPrimary,
        padding: 15,
        margin: 10,
        borderRadius: 8,
        alignItems: 'center',
        height: 50,
        width: '80%',
        justifyContent: 'enter',
        alignContent: 'center',
        elevation: 10,
    },
    buttonText: {
        color: colores.buttonPrimaryText,
        fontSize: 20,
        textAlign: 'center',
    },
});