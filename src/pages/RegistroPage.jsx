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
    <>
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 rounded-b-4xl"
        >
          <div>
            <h3 className="text-lg font-medium text-center">Crea tu Cuenta</h3>
            {errores && errores.general && (
              <div className="p-3 -mb-5 text-red-700">
                {errores.general}
              </div>
            )}

            <div className="py-7">
              <div className="flex flex-col mb-3">
                <label className="mb-1">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="w-full border border-black text-black p-2"
                />
                {errores.nombre && (
                  <p className="text-red-400 text-xs mt-1">
                    {errores.nombre[0]}
                  </p>
                )}
              </div>
              <div className="flex flex-col mb-3">
                <label className="mb-1">email</label>
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-black text-black p-2"
                />
                {errores.email && (
                  <p className="text-red-400 text-xs mt-1">
                    {errores.email[0]}
                  </p>
                )}
              </div>
              <div className="flex flex-col">
                <label className="mb-1">password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-black text-black p-2"
                />
                {errores.password && (
                  <ul className="text-red-400 text-xs mt-1 list-disc list-inside">
                    {errores.password.map((err, index) => (
                      <li key={index}>{err}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="w-full bg-blue-700 text-white font-medium py-3"
            >
              {cargando ? "registrando....." : "registrarse"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default RegistroPage;
