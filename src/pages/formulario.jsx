const inputClass =
  "w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3.5 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10";

function Formulario({ form, onChange, onSubmit, cargando }) {
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input
        className={`${inputClass} sm:col-span-2`}
        name="nombre"
        placeholder="Nombre del producto"
        value={form.nombre}
        onChange={onChange}
        required
      />

      <textarea
        className={`${inputClass} min-h-28 resize-none sm:col-span-2`}
        name="descripcion"
        placeholder="Descripcion"
        value={form.descripcion}
        onChange={onChange}
        required
      />

      <input
        className={inputClass}
        name="precio"
        type="number"
        min="0"
        step="0.01"
        placeholder="Precio"
        value={form.precio}
        onChange={onChange}
        required
      />

      <input
        className={inputClass}
        name="stock"
        type="number"
        min="0"
        placeholder="Stock"
        value={form.stock}
        onChange={onChange}
        required
      />

      <select
        className={`${inputClass} cursor-pointer sm:col-span-2`}
        name="categoria"
        value={form.categoria}
        onChange={onChange}
        required
      >
        <option value="">Selecciona una categoria</option>
        <option value="Tecnologia">Tecnologia</option>
        <option value="Ropa">Ropa</option>
        <option value="Hogar">Hogar</option>
        <option value="Alimentos">Alimentos</option>
        <option value="Belleza">Belleza</option>
        <option value="Deportes">Deportes</option>
        <option value="Otros">Otros</option>
      </select>

      <button
        type="submit"
        disabled={cargando}
        className="sm:col-span-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 px-5 py-4 font-black text-white shadow-lg shadow-violet-950/40 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {cargando ? "Guardando..." : "Registrar producto"}
      </button>
    </form>
  );
}

export default Formulario;
