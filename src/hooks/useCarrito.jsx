import { useContext } from "react";
import { CarritoContext } from "../context/carritoContextoBase"; 

export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error("useCarrito debe ser usado dentro de un CarritoProvider");
  }
  return context;
};