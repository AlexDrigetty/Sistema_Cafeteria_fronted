import { useState, useEffect } from "react";
import {
  CheckCircle2,
  XCircle,
  ChevronRight,
  Calendar,
  Coffee,
} from "lucide-react";
import {
  cambiarEstadoOrden,
  cargarPedidosClientes,
} from "../../services/Admin/adminService";

const ESTADOS_CONFIG = {
  PENDIENTE: {
    label: "Pendiente",
    color: "bg-yellow-100 text-yellow-700",
    siguiente: "PAGADO",
    btnLabel: "Marcar como Pagado",
  },
  PAGADO: {
    label: "Pagado",
    color: "bg-blue-100 text-blue-700",
    siguiente: "EN_PREPARACION",
    btnLabel: "Iniciar Preparación",
  },
  EN_PREPARACION: {
    label: "En Preparación",
    color: "bg-orange-100 text-orange-700",
    siguiente: "LISTO",
    btnLabel: "Marcar como Listo",
  },
  LISTO: {
    label: "Listo para Recoger",
    color: "bg-purple-100 text-purple-700",
    siguiente: "COMPLETADO",
    btnLabel: "Entregado / Completado",
  },
  COMPLETADO: {
    label: "Completado",
    color: "bg-green-100 text-green-700",
    siguiente: null,
  },
  CANCELADO: {
    label: "Cancelado",
    color: "bg-red-100 text-red-700",
    siguiente: null,
  },
};

function PedidosClientes() {
  const [ordenes, setOrdenes] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Fecha de HOY para el filtro por defecto
  const hoyLocal = new Date();
  const fechaInicial = `${hoyLocal.getFullYear()}-${String(
    hoyLocal.getMonth() + 1,
  ).padStart(2, "0")}-${String(hoyLocal.getDate()).padStart(2, "0")}`;

  const [fechaFiltro, setFechaFiltro] = useState(fechaInicial);
  const [page, setPage] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const data = await cargarPedidosClientes();
        if (isMounted) setOrdenes(data);
      } catch (error) {
        console.error("Error al cargar", error);
      } finally {
        if (isMounted) setCargando(false);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleCambiarEstado = async (id, nuevoEstado) => {
    try {
      await cambiarEstadoOrden(id, nuevoEstado);
      const data = await cargarPedidosClientes();
      setOrdenes(data);
    } catch (error) {
      console.error("Error al editar estado", error);
    }
  };

  const ordenesFiltradas = ordenes.filter((o) => {
    if (!fechaFiltro) return true;
    const fechaPedido = o.fecha.split("T")[0];
    return fechaPedido === fechaFiltro;
  });

  const ordenesOrdenadas = ordenesFiltradas.sort((a, b) => {
    const aFinal = ["COMPLETADO", "CANCELADO"].includes(a.estado);
    const bFinal = ["COMPLETADO", "CANCELADO"].includes(b.estado);
    if (aFinal && !bFinal) return 1;
    if (!aFinal && bFinal) return -1;
    return new Date(a.fecha) - new Date(b.fecha);
  });

  const itemsPorPagina = 5;
  const totalPaginas = Math.ceil(ordenesOrdenadas.length / itemsPorPagina);
  const ordenesPaginadas = ordenesOrdenadas.slice(
    page * itemsPorPagina,
    (page + 1) * itemsPorPagina,
  );

  const formatearHora = (fechaString) => {
    if (!fechaString) return "";
    const horaParte = fechaString.split("T")[1]?.split(".")[0];
    if (!horaParte) return "";

    const [horaStr, minutoStr] = horaParte.split(":");
    const hora = parseInt(horaStr);
    const minuto = minutoStr;

    const ampm = hora >= 12 ? "PM" : "AM";
    const hora12 = hora % 12 || 12;

    return `${hora12}:${minuto} ${ampm}`;
  };

  if (cargando)
    return (
      <div className="text-center mt-10 text-[#006241] font-bold uppercase tracking-wide">
        Cargando órdenes...
      </div>
    );

  return (
    <div className="w-full animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1E3932]">
            Flujo de Pedidos
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Gestiona los pedidos entrantes paso a paso.
          </p>
        </div>

        <div className="flex items-center gap-2 border border-gray-300 px-3 py-2 bg-white">
          <Calendar className="w-4 h-4 text-gray-500" />
          <input
            type="date"
            value={fechaFiltro}
            onChange={(e) => {
              setFechaFiltro(e.target.value);
              setPage(0);
            }}
            className="text-sm focus:outline-none text-gray-700 bg-transparent"
          />
          <button
            onClick={() => {
              setFechaFiltro(fechaInicial);
              setPage(0);
            }}
            className="text-xs text-[#006241] font-bold ml-2"
          >
            Hoy
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {ordenesPaginadas.length === 0 ? (
          <div className="text-center py-10 bg-white border border-gray-200 text-gray-500 font-bold">
            No hay pedidos registrados para esta fecha.
          </div>
        ) : (
          ordenesPaginadas.map((orden) => {
            const config =
              ESTADOS_CONFIG[orden.estado] || ESTADOS_CONFIG.PENDIENTE;
            const esFinal = !config.siguiente;

            return (
              <div
                key={orden.id}
                className={`bg-white border ${
                  esFinal
                    ? "border-gray-200 opacity-70"
                    : "border-gray-300 shadow-sm"
                } flex flex-col md:flex-row`}
              >
                <div className="p-5 md:w-1/3 border-b md:border-b-0 md:border-r border-gray-200 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                        Solicitud #{orden.id}
                      </span>
                      <span
                        className={`px-2 py-1 text-[10px] font-bold uppercase ${config.color}`}
                      >
                        {config.label}
                      </span>
                    </div>
                    <p className="font-bold text-[#1E3932] text-lg">
                      {orden.cliente}
                    </p>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                      {formatearHora(orden.fecha)} hrs
                    </p>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between bg-gray-50">
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      Productos a preparar
                    </p>
                    <ul className="space-y-3">
                      {orden.detalles?.map((detalle, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white border border-gray-300 flex items-center justify-center shrink-0">
                            <Coffee className="w-5 h-5 text-gray-400" />
                          </div>

                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-[#1E3932]">
                              {detalle.cantidad}x {detalle.nombreProducto}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex justify-end">
                    {esFinal ? (
                      <span className="flex items-center gap-1.5 text-sm font-bold text-gray-400 uppercase">
                        {orden.estado === "COMPLETADO" ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                        Pedido Finalizado
                      </span>
                    ) : (
                      <button
                        onClick={() =>
                          handleCambiarEstado(orden.id, config.siguiente)
                        }
                        className="flex items-center gap-2 bg-[#006241] hover:bg-[#1E3932] text-white px-6 py-2.5 text-sm font-bold transition-colors uppercase tracking-wide"
                      >
                        {config.btnLabel} <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {totalPaginas > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 border border-gray-300 text-sm font-bold disabled:opacity-50 hover:bg-gray-50"
          >
            Anterior
          </button>
          {Array.from({ length: totalPaginas }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-9 h-9 border text-sm font-bold ${
                page === i
                  ? "bg-[#006241] text-white border-[#006241]"
                  : "bg-white hover:bg-gray-50"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={page >= totalPaginas - 1}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 border border-gray-300 text-sm font-bold disabled:opacity-50 hover:bg-gray-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
export default PedidosClientes;
