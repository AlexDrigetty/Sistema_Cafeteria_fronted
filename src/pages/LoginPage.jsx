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
    <>
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 rounded-b-4xl"
        >
          <div>
            <h3 className="text-lg font-medium text-center">Login</h3>
            {error.general && (
              <p className="text-red-700 font-medium p-3">{error.general}</p>
            )}
            <div className="flex flex-col mb-3">
              <label>email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-black text-black p-2"
              />
              {error.email && (
                <p className="text-red-700 font-medium">{error.email[0]}</p>
              )}
            </div>
            <div className="flex flex-col mb-3">
              <label>password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border border-black text-black p-2"
              />
              {error.password && (
                <p className="text-red-700 font-medium">{error.password[0]}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-blue-700 text-white font-medium py-3"
            >
              {cargando ? "iniciando Sesion" : "Iniciar Seccion"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default LoginPage;
