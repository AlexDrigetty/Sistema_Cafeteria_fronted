import api from "./api";

export const agregarCarritoProducto = async (
  carritoId,
  productoId,
  cantidad,
) => {
  try {
    const response = await api.post("/carrito/agregar", {
      carritoId: carritoId ? Number(carritoId) : null,
      productoId: Number(productoId),
      cantidad: Number(cantidad),
    });
    return response.data;
  } catch (error) {
    console.error("Error al agregar producto al carrito: ", error);
    throw error;
  }
};
export const obtenerCarritoId = async(carritoId) =>{
  try {
    const response = await api.get(`/carrito/${carritoId}`);
    return response.data;
  } catch (error) {
    console.error("Ocurrio un error al obtener CarritoId", error);
  }
}
export const confirmarOrden = async (carritoId) => {
  try {
    const response = await api.post(`/ordenes/confirmar/${carritoId}`);
    return response.data;
  } catch (error) {
    console.error("Ocurrio un error al confirmar orden", error);
  }
};
