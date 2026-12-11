import { useState, useEffect, useMemo, useCallback } from "react";
import { CarritoContext } from "./carritoContextoBase";
import {
  agregarCarritoProducto,
  confirmarOrden,
  obtenerCarritoId,
} from "../services/carritoService";

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState(null);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [mensajeExito, setMensajeExito] = useState(null);
  const [mensajeError, setMensajeError] = useState(null);

  useEffect(() => {
    const cargarCarritoExistente = async () => {
      const carritoGuardadoId = localStorage.getItem("carritoId");
      if (carritoGuardadoId) {
        try {
          const data = await obtenerCarritoId(carritoGuardadoId);
          console.log("id del carrito: ", carritoGuardadoId);
          setCarrito(data);
        } catch (error) {
          console.error("Error al recuperar el carrito:", error);
          localStorage.removeItem("carritoId");
        }
      }
    };
    cargarCarritoExistente();
  }, []);

  const handleAgregarPedido = useCallback(async (productoId) => {
    const carritoActual = localStorage.getItem("carritoId");
    try {
      const data = await agregarCarritoProducto(carritoActual, productoId, 1);
      if (!carritoActual) {
        localStorage.setItem("carritoId", data.carritoId);
      }
      setCarrito(data);
    } catch (error) {
      console.error("ocurrio un error al agregar al carrito", error);

      const messageBackend =
        error.response?.data?.mensaje || "Error al agregar producto";
      setMensajeError(messageBackend);
      setTimeout(() => setMensajeError(null), 4000);
    }
  }, []);

  const handleConfirmarPedido = useCallback(async () => {
    const carritoActual = localStorage.getItem("carritoId");
    if (carritoActual != null) {
      try {
        const ordenConfirmado = await confirmarOrden(carritoActual);
        setCarrito(null);
        setCarritoAbierto(false);
        localStorage.removeItem("carritoId");

        setMensajeExito(
          "¡Pedido confirmado! Tu orden #" +
            ordenConfirmado.id +
            " está en preparación",
        );
        setTimeout(() => setMensajeExito(null), 4000);
      } catch (error) {
        console.log("ocurrio un error", error);
      }
    }
  }, []);

  const limpiarCarrito = useCallback(() => {
    setCarrito(null);
    localStorage.removeItem("carritoId");
  }, []);

  const cantidadTotalItems = carrito?.items
    ? carrito.items.reduce((acc, item) => acc + item.cantidad, 0)
    : 0;

  const value = useMemo(
    () => ({
      carrito,
      carritoAbierto,
      setCarritoAbierto,
      mensajeExito,
      setMensajeExito,
      handleAgregarPedido,
      handleConfirmarPedido,
      cantidadTotalItems,
      limpiarCarrito,
      mensajeError,
      setMensajeError,
    }),
    [
      carrito,
      carritoAbierto,
      mensajeExito,
      cantidadTotalItems,
      handleAgregarPedido,
      handleConfirmarPedido,
      limpiarCarrito,
      mensajeError,
      setMensajeError,
    ],
  );

  return (
    <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>
  );
}
