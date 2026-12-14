import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registrarCliente } from "../services/authService";

function RegistroPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
  });

  const [cargando, setCargando] = useState(false);
  const [errores, setErrores] = useState({});

  const navegacion = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errores[name]) {
      setErrores({ ...errores, [name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrores({});
    setCargando(true);
    try {
      await registrarCliente(formData);
      navegacion("/login");
    } catch (error) {
      if (error.response?.data?.erroresCampos) {
        setErrores(error.response.data.erroresCampos);
      } else if (error.response?.data?.mensaje) {
        setErrores({ general: error.response.data.mensaje });
      } else {
        setErrores({ general: "Ocurrio un error inesperado" });
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-3xl font-extrabold text-[#1E3932] mb-2">Crea tu cuenta</h3>
      <p className="text-gray-500 mb-8 text-sm">Únete a AmberCafe y empieza a pedir.</p>
      
      {errores.general && <div className="bg-red-50 text-red-600 p-3 text-sm mb-6 border-l-4 border-red-500">{errores.general}</div>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Nombre completo</label>
          <input
            type="text" name="nombre" value={formData.nombre} onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#006241] transition-colors rounded-none"
          />
          {errores.nombre && <p className="text-red-500 text-xs mt-1">{errores.nombre[0]}</p>}
        </div>

        <div>
          <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Correo</label>
          <input
            type="email" name="email" value={formData.email} onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#006241] transition-colors rounded-none"
          />
          {errores.email && <p className="text-red-500 text-xs mt-1">{errores.email[0]}</p>}
        </div>

        <div>
          <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Contraseña</label>
          <input
            type="password" name="password" value={formData.password} onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#006241] transition-colors rounded-none"
          />
          {errores.password && <p className="text-red-500 text-xs mt-1">{errores.password[0]}</p>}
        </div>

        <button
          type="submit" disabled={cargando}
          className="w-full bg-[#006241] text-white font-bold py-3 hover:bg-[#1E3932] transition-colors disabled:opacity-70 rounded-none uppercase tracking-wide text-sm"
        >
          {cargando ? "Registrando..." : "Crear Cuenta"}
        </button>
      </form>
    </div>
  );
}

export default RegistroPage;
