import api from "../api";

export const obtenerProductos = async (page, size, search, categoriaId) => {
  try {
    const response = await api.get(`/admin/productos`, {
        params:{
            page: Number(page),
            size: Number(size),
            search: search ? String(search) : null,
            categoriaId: categoriaId ? Number(categoriaId) : null,
        }
    });

    return response.data;
  } catch (error) {
    console.error("Error: " + error);
    throw error;
  }
};

export const crearProducto = async (data) => {
  try {
    const response = await api.post(`/admin/productos`, data);
    return response.data;
  } catch (error) {
    console.error("Error: " + error);
    throw error;
  }
};

export const actualizarProducto = async (id, data) => {
  try {
    const response = await api.put(`/admin/productos/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error: " + error);
    throw error;
  }
};

export const eliminarProducto = async (id) => {
  try {
    const response = await api.delete(`/admin/productos/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error: " + error);
    throw error;
  }
};
