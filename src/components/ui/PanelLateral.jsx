function PanelLateral({ abierto, onCerrar, titulo, children }) {
  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        abierto
          ? "visible pointer-events-auto"
          : "invisible pointer-events-none"
      }`}
    >
      <div
        onClick={onCerrar}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
          abierto ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-white border-l border-gray-200 flex flex-col transform transition-transform duration-300 ease-in-out ${
          abierto ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-300">
          <h3 className="text-xl font-bold text-[#006241] uppercase tracking-wider">
            {titulo}
          </h3>
          <button
            onClick={onCerrar}
            className="text-gray-400 hover:text-black text-xl cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-[#F8F9FA]">
          {children}
        </div>
      </aside>
    </div>
  );
}

export default PanelLateral;
