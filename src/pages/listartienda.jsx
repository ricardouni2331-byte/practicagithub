function ListarTienda({ tiendas, onEdit, onDelete, cargando }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm text-slate-300">
          <thead className="bg-white/[0.06] text-xs uppercase tracking-[0.16em] text-slate-400">
            <tr>
              <th className="px-5 py-4">Nombre</th>
              <th className="px-5 py-4">Descripcion</th>
              <th className="px-5 py-4 text-right">Precio</th>
              <th className="px-5 py-4">Stock</th>
              <th className="px-5 py-4">Categoria</th>
              <th className="px-5 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr>
                <td colSpan="6" className="px-5 py-14 text-center text-slate-400">
                  Cargando productos...
                </td>
              </tr>
            ) : tiendas.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-5 py-14 text-center">
                  <div className="mx-auto max-w-sm">
                    <p className="text-lg font-semibold text-slate-300">
                      No hay productos registrados
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Crea el primer producto desde el formulario.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              tiendas.map((tienda) => (
                <tr
                  key={tienda.id}
                  className="border-t border-white/10 transition hover:bg-white/[0.03]"
                >
                  <td className="px-5 py-4 font-semibold text-white">
                    {tienda.nombre}
                  </td>
                  <td className="max-w-[300px] px-5 py-4 text-slate-400">
                    <p className="line-clamp-2">{tienda.descripcion}</p>
                  </td>
                  <td className="px-5 py-4 text-right font-bold text-emerald-200">
                    ${Number(tienda.precio || 0).toLocaleString()}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-white/5 px-3 py-1 font-bold text-white">
                      {tienda.stock}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100">
                      {tienda.categoria}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => onEdit(tienda)}
                        className="rounded-lg border border-amber-300/60 px-3 py-2 font-semibold text-amber-200 transition hover:bg-amber-300 hover:text-slate-950"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(tienda.id)}
                        className="rounded-lg border border-rose-400/60 px-3 py-2 font-semibold text-rose-300 transition hover:bg-rose-500 hover:text-white"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListarTienda;
