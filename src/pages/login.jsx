import { useState } from "react";
import { loginUsuario, registrarUsuario } from "../assets/services/api";

function Login({ onLogin }) {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (modoRegistro && password !== passwordConfirmation) {
      setError("Las contrasenas no coinciden.");
      return;
    }

    setCargando(true);

    try {
      const data = modoRegistro
        ? await registrarUsuario({
            name,
            nombre: name,
            email,
            correo: email,
            password,
            contrasena: password,
            password_confirmation: passwordConfirmation
          })
        : await loginUsuario({
            email,
            password,
            correo: email,
            contrasena: password
          });
      onLogin(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#060b18] px-5 py-8 text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_85%_85%,rgba(217,70,239,0.18),transparent_34%)]" />

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-64px)] max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/40 backdrop-blur lg:grid-cols-[0.95fr_1fr]">
          <div className="hidden bg-gradient-to-br from-cyan-500/12 via-violet-500/10 to-fuchsia-500/12 p-10 lg:flex lg:flex-col lg:justify-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-200">
                Tienda Admin
              </p>
              <h1 className="mt-5 text-4xl font-black leading-tight text-white xl:text-5xl">
                Gestiona tus productos con claridad.
              </h1>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
                Crea tu usuario, entra al panel y administra productos,
                precios, stock y categorias desde una sola vista.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-7 sm:p-9 lg:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-fuchsia-200">
              {modoRegistro ? "Nueva cuenta" : "Acceso"}
            </p>
            <h2 className="mt-3 text-3xl font-black text-white">
              {modoRegistro ? "Crear usuario" : "Iniciar sesion"}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {modoRegistro
                ? "Registra un usuario nuevo para entrar al panel."
                : "Ingresa para registrar, listar y actualizar productos."}
            </p>

            {error && (
              <div className="mt-6 rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                {error}
              </div>
            )}

            <div className="mt-7 grid gap-4">
              {modoRegistro && (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nombre"
                  className="h-14 rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10"
                  required
                />
              )}

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Correo electronico"
                className="h-14 rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10"
                required
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contrasena"
                className="h-14 rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10"
                required
              />
              {modoRegistro && (
                <input
                  type="password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  placeholder="Confirmar contrasena"
                  className="h-14 rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10"
                  required
                />
              )}

              <button
                type="submit"
                disabled={cargando}
                className="mt-2 h-14 rounded-2xl bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 font-black text-white shadow-lg shadow-violet-950/40 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cargando
                  ? modoRegistro
                    ? "Creando usuario..."
                    : "Ingresando..."
                  : modoRegistro
                    ? "Crear cuenta"
                    : "Entrar"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setModoRegistro((actual) => !actual);
                  setError("");
                }}
                className="rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-cyan-300/50 hover:bg-white/5 hover:text-white"
              >
                {modoRegistro
                  ? "Ya tengo cuenta"
                  : "Crear usuario nuevo"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Login;
