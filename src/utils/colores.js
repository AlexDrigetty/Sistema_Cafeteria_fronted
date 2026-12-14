export const getCategoryColor = (nombreCategoria) => {
  if (!nombreCategoria) return "bg-gray-100 text-gray-600";
  const nombre = nombreCategoria.toLowerCase();

  if (nombre.includes("caliente") || nombre.includes("café"))
    return "bg-red-100 text-red-700";
  if (
    nombre.includes("fría") ||
    nombre.includes("fria") ||
    nombre.includes("helado")
  )
    return "bg-blue-100 text-blue-700";
  if (nombre.includes("postre") || nombre.includes("dulce"))
    return "bg-pink-100 text-pink-700";
  if (nombre.includes("comida") || nombre.includes("salado"))
    return "bg-orange-100 text-orange-700";

  return "bg-[#D4E9E2] text-[#006241]";
};
