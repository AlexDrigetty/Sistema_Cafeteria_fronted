import api from "../services/api";
export const registrarCliente = async (datosUsuario) => {
  try {
    const response = await api.post(`/auth/register`, datosUsuario);
    return response.data;
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    throw error;
  }
};

export const loginCliente = async (credenciales) => {
  try {
    const response = await api.post(`/auth/login`, credenciales, {
      skipAuthRedirect: true 
    });
    if(response.data.token){
        localStorage.setItem("token", response.data.token)
    }
    return response.data;
  } catch (error) {
    console.error("Ocurrio un error al logearse");
    throw error;
  }
};
