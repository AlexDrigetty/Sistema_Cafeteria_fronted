import { jwtDecode } from "jwt-decode";
import { useCallback } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { loginCliente } from "../services/authService";
import { useMemo } from "react";
import { AuthContext } from "./AuthContexBase";
import { useCarrito } from "../hooks/useCarrito";

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true);

  const { limpiarCarrito } = useCarrito();

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken(null);
    setUsuario(null);
    limpiarCarrito();
  }, [limpiarCarrito]);

  useEffect(() => {
    const cargarUsuario = () => {
      const tokenGuardado = localStorage.getItem("token");
      if (tokenGuardado) {
        try {
          const datos = jwtDecode(tokenGuardado);
          const tiempoActual = Date.now() / 1000;

          if (datos.exp < tiempoActual) {
            console.warn("token expirado");
            localStorage.removeItem("token");
            setToken(null);
            setUsuario(null);
          } else {
            setToken(tokenGuardado);
            setUsuario({
              nombre: datos.nombre || "nombre",
              email: datos.sub,
              rol: datos.rol || "rol",
            });
          }
        } catch (error) {
          console.error("Token invalido", error);
          localStorage.removeItem("token");
          setToken(null);
          setUsuario(null);
        }
      }
      setCargando(false);
    };
    cargarUsuario();
  }, []);

  const login = useCallback(async (credenciales) => {
    const data = await loginCliente(credenciales);
    if (data.token) {
      localStorage.setItem("token", data.token);
      const datos = jwtDecode(data.token);
      setToken(data.token);
      setUsuario({
        nombre: datos.nombre || "nombre",
        email: datos.sub,
        rol: datos.rol || "rol",
      });
    }
    return data;
  }, []);

  const estaAutenticado = !!token;

  const value = useMemo(
    () => ({
      usuario,
      token,
      estaAutenticado,
      cargandoAuth: cargando,
      login,
      logout,
    }),
    [usuario, token, estaAutenticado, cargando, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
