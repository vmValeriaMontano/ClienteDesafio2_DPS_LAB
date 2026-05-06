// datos.js
export const PRODUCTOS_MOCK = [
    { id: '101', nombre: 'Teclado Mecánico RGB', descripcion: "Nose", stock: 25, precio: "$99.99" },
    { id: '102', nombre: 'Monitor Gamer 24"', descripcion: "Nose", stock: 10, precio: "$199.99" },
    { id: '103', nombre: 'Mouse Óptico Inalámbrico', descripcion: "Nose", stock: 50, precio: "$29.99" },
    { id: '104', nombre: 'Auriculares HyperX', descripcion: "Nose", stock: 15, precio: "$79.99" },
];

export const actualizarStock = (id, cantidadARestar) => {
    const producto = PRODUCTOS_MOCK.find(p => p.id === id);
    if (producto) {
        if (producto.stock - cantidadARestar >= 0) {
            producto.stock -= cantidadARestar;
            return { exito: true };
        }
        return { exito: false, mensaje: "Stock insuficiente" };
    }
    return { exito: false, mensaje: "Producto no encontrado" };
};