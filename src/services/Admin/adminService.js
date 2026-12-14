import api from "../api";


export const cargarPedidosClientes = async() => {
  try {
    const response = await api.get(`/admin/ordenes`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener órdenes del admin", error);
    throw error;
  }
};

export const cambiarEstadoOrden = async (id, estadoNuevo) => {
  try {
    const response = await api.patch(`/admin/ordenes/${id}/estado`, {
      estado: estadoNuevo,
    });
    return response.data;
  } catch (error) {
    console.error("Error al actualizar el estado", error);
    throw error;
  }
};