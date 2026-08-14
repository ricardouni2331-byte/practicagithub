const inputClass =
  "w-full rounded-2xl border border-amber-300/25 bg-slate-950/70 px-4 py-3.5 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-amber-300 focus:ring-4 focus:ring-amber-300/10";

function FormularioActualizar({
  form,
  onChange,
  onSubmit,
  onCancel,
  cargando
}) {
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

      <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={cargando}
          className="flex-1 rounded-2xl bg-gradient-to-r from-amber-300 to-orange-500 px-5 py-4 font-black text-slate-950 shadow-lg shadow-orange-950/30 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {cargando ? "Actualizando..." : "Actualizar producto"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-2xl border border-slate-600 px-5 py-4 font-semibold text-slate-200 transition hover:border-slate-300 hover:bg-white/5"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default FormularioActualizar;
