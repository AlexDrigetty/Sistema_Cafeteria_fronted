function PanelLateral({ abierto, onCerrar, titulo, children }) {
  if (!abierto) return null;

  return (
    <div className="fixed inset-0 flex z-40 ">
      <div onClick={onCerrar} className="fixed inset-0 bg-black/40 backdrop-blur-xs" />

      <aside className="relative ml-auto h-full w-full max-w-md bg-[#16100d] border-l border-amber-900/30 text-white shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-6 border-b border-[#3e2c23] bg-[#1a120b]">
          <h3 className="text-xl font-bold bg-linear-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent ">{titulo}</h3>
          <button
            onClick={onCerrar}
            className="text-gray-400 hover:text-white px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </aside>
    </div>
  );
}
export default PanelLateral;
