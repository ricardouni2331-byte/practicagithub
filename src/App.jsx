import { useEffect, useState } from "react";
import Formulario from "./pages/formulario";
import FormularioActualizar from "./pages/formularioactualizar";
import ListarTienda from "./pages/listartienda";
import Login from "./pages/login";
import {
  createTienda,
  deleteTienda,
  getTiendas,
  updateTienda
} from "./assets/services/api";

const formInicial = {
  nombre: "",
  descripcion: "",
  precio: "",
  stock: "",
  categoria: ""
};

function App() {
  const [autenticado, setAutenticado] = useState(
    () => Boolean(localStorage.getItem("token"))
  );
  const [tiendas, setTiendas] = useState([]);
  const [form, setForm] = useState(formInicial);
  const [tiendaEditando, setTiendaEditando] = useState(null);
  const [cargandoLista, setCargandoLista] = useState(false);
  const [cargandoFormulario, setCargandoFormulario] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const cargarTiendas = async () => {
    try {
      setError("");
      setCargandoLista(true);
      const data = await getTiendas();
      setTiendas(data);
    } catch (err) {
      setError(err.message);
      setTiendas([]);
    } finally {
      setCargandoLista(false);
    }
  };

  useEffect(() => {
    if (!autenticado) return undefined;

    let activo = true;

    const cargarInicial = async () => {
      try {
        setError("");
        setCargandoLista(true);
        const data = await getTiendas();
        if (activo) {
          setTiendas(data);
        }
      } catch (err) {
        if (activo) {
          setError(err.message);
          setTiendas([]);
        }
      } finally {
        if (activo) {
          setCargandoLista(false);
        }
      }
    };

    cargarInicial();

    return () => {
      activo = false;
    };
  }, [autenticado]);

  const iniciarSesion = (data) => {
    const token =
      data.token ||
      data.access_token ||
      data.accessToken ||
      data.plainTextToken ||
      data.authorisation?.token ||
      data.authorization?.token;

    if (!token) {
      throw new Error(
        "El backend no devolvio token. Revisa que /api/login retorne JSON con token."
      );
    }

    localStorage.setItem("token", token);
    setAutenticado(true);
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setAutenticado(false);
    setTiendas([]);
    limpiarFormulario();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const limpiarFormulario = () => {
    setForm(formInicial);
    setTiendaEditando(null);
  };

  const prepararProducto = () => ({
    ...form,
    precio: Number(form.precio),
    stock: Number(form.stock)
  });

  const guardarTienda = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setMensaje("");
      setCargandoFormulario(true);
      await createTienda(prepararProducto());
      setMensaje("Producto registrado correctamente.");
      limpiarFormulario();
      await cargarTiendas();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargandoFormulario(false);
    }
  };

  const seleccionarTienda = (tienda) => {
    setTiendaEditando(tienda);
    setForm({
      nombre: tienda.nombre || "",
      descripcion: tienda.descripcion || "",
      precio: tienda.precio || "",
      stock: tienda.stock || "",
      categoria: tienda.categoria || ""
    });
    setMensaje("");
    setError("");
  };

  const actualizarTienda = async (e) => {
    e.preventDefault();
    if (!tiendaEditando) return;

    try {
      setError("");
      setMensaje("");
      setCargandoFormulario(true);
      await updateTienda(tiendaEditando.id, prepararProducto());
      setMensaje("Producto actualizado correctamente.");
      limpiarFormulario();
      await cargarTiendas();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargandoFormulario(false);
    }
  };

  const eliminarTienda = async (id) => {
    const confirmar = window.confirm("Quieres eliminar este producto?");
    if (!confirmar) return;

    try {
      setError("");
      setMensaje("");
      await deleteTienda(id);
      setMensaje("Producto eliminado correctamente.");
      await cargarTiendas();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!autenticado) {
    return <Login onLogin={iniciarSesion} />;
  }

  return (
    <main className="min-h-screen bg-[#060b18] text-slate-100">
      <div className="fixed inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(217,70,239,0.16),transparent_34%)]" />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8">
        <header className="mb-7 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
              Panel Tiendas
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-white md:text-4xl">
              Gestion de productos
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-300">
              Total registrados:{" "}
              <span className="font-bold text-white">{tiendas.length}</span>
            </div>
            <button
              type="button"
              onClick={cerrarSesion}
              className="rounded-2xl border border-rose-400/40 px-4 py-3 text-sm font-semibold text-rose-200 transition hover:bg-rose-500 hover:text-white"
            >
              Salir
            </button>
          </div>
        </header>

        {(mensaje || error) && (
          <div
            className={`mb-6 rounded-2xl border px-5 py-4 ${
              error
                ? "border-rose-400/40 bg-rose-500/10 text-rose-100"
                : "border-emerald-400/40 bg-emerald-500/10 text-emerald-100"
            }`}
          >
            {error || mensaje}
          </div>
        )}

        <div className="grid items-start gap-6 xl:grid-cols-[430px_1fr]">
          <section className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/25 backdrop-blur">
            <h2 className="mb-5 text-3xl font-black leading-tight text-white">
              {tiendaEditando ? "Actualizar producto" : "Registrar producto"}
            </h2>

            {tiendaEditando ? (
              <FormularioActualizar
                form={form}
                onChange={handleChange}
                onSubmit={actualizarTienda}
                onCancel={limpiarFormulario}
                cargando={cargandoFormulario}
              />
            ) : (
              <Formulario
                form={form}
                onChange={handleChange}
                onSubmit={guardarTienda}
                cargando={cargandoFormulario}
              />
            )}
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/25 backdrop-blur">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-white">Listado</h2>
              <button
                type="button"
                onClick={cargarTiendas}
                className="rounded-xl border border-cyan-300/40 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-300 hover:text-slate-950"
              >
                Recargar
              </button>
            </div>

            <ListarTienda
              tiendas={tiendas}
              onEdit={seleccionarTienda}
              onDelete={eliminarTienda}
              cargando={cargandoLista}
            />
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;
