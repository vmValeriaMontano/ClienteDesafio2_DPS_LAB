import { View, StyleSheet, Text, TouchableOpacity } from "react-native"

export function ProductoCard({ item, elegirProducto }) {
    return (
        <TouchableOpacity style={styles.card} onPress={() => elegirProducto(item.id)}>
            <Text style={styles.name}>{item.nombre}</Text>
            <Text style={styles.des}>{item.descripcion}</Text>
            <Text style={styles.info}>ID: {item.id}  |  Stock: {item.stock} | Precio: {item.precio}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 10, elevation: 3, width: 'full' },
    name: { fontSize: 25, fontWeight: 'bold' },
    des: { fontSize: 16, color: '#094a9a', fontWeight: 'bold' },
    info: { fontSize: 18, color: '#12abe3' },
    fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#28a745', padding: 20, borderRadius: 50 }
});