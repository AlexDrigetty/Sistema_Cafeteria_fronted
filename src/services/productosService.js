import api from "./api";

export const listarProductos = async (page, size, search, categoriaId) => {
  try {
    const response = await api.get("/productos", {
      params: {
        page: Number(page),
        size: Number(size),
        search: search ? String(search) : null,
        categoriaId: categoriaId ? Number(categoriaId) : null,
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener los productos:", error);
    throw error;
  }
};