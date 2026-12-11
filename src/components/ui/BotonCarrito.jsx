function BotonCarrito({ cantidadItems, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white p-2.5 rounded-full transition shadow cursor-pointer"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>

      {cantidadItems > 0 && (
        <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow">
          {cantidadItems}
        </span>
      )}
    </button>
  );
}

export default BotonCarrito;
