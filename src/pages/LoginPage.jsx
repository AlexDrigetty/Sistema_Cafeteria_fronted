import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { jwtDecode } from "jwt-decode";

function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { login } = useAuth();
  const [error, setError] = useState({});
  const [cargando, setCargando] = useState(false);
  const navegacion = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (error[name]) {
      setError({ ...error, [name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError({});
    setCargando(true);

    try {
      const data = await login(formData);
      const usuarioLogeado = jwtDecode(data.token);
      if (usuarioLogeado.rol === "ADMIN") {
        navegacion("/admin");
      } else {
        navegacion("/");
      }
    } catch (error) {
      if (error.response?.data?.erroresCampos) {
        setError(error.response.data.erroresCampos);
      } else if (error.response?.data?.mensaje) {
        setError({ general: error.response.data.mensaje });
      } else {
        setError({ general: "Ocurrio un error al iniciar sesion" });
      }
    } finally {
      setCargando(false);
    }
  };

   return (
    <div className="w-full">
      <h3 className="text-3xl font-extrabold text-[#1E3932] mb-2">Bienvenido de nuevo</h3>
      <p className="text-gray-500 mb-8 text-sm">Ingresa tus credenciales para acceder.</p>
      
      {error.general && <div className="bg-red-50 text-red-600 p-3 text-sm mb-6 border-l-4 border-red-500">{error.general}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Correo</label>
          <input
            type="email" name="email" value={formData.email} onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#006241] transition-colors rounded-none"
          />
          {error.email && <p className="text-red-500 text-xs mt-1">{error.email[0]}</p>}
        </div>

        <div>
          <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Contraseña</label>
          <input
            type="password" name="password" value={formData.password} onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-[#006241] transition-colors rounded-none"
          />
          {error.password && <p className="text-red-500 text-xs mt-1">{error.password[0]}</p>}
        </div>

        <button
          type="submit" disabled={cargando}
          className="w-full bg-[#006241] text-white font-bold py-3 hover:bg-[#1E3932] transition-colors disabled:opacity-70 rounded-none uppercase tracking-wide text-sm"
        >
          {cargando ? "Ingresando..." : "Iniciar Sesión"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
