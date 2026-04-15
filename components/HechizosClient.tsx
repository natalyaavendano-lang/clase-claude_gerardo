"use client";

import { useState, useMemo } from "react";

type Hechizo = {
  nombre: string;
  tipo: string;
  descripcion: string;
  libro: string;
  icon: string;
};

const tipos: Record<string, string> = {
  Encantamiento: "bg-blue-900/40 text-blue-300 border-blue-700/50",
  "Encantamiento defensivo": "bg-green-900/40 text-green-300 border-green-700/50",
  "Encantamiento de reparación": "bg-teal-900/40 text-teal-300 border-teal-700/50",
  "Encantamiento protector": "bg-purple-900/40 text-purple-300 border-purple-700/50",
  "Encantamiento de luz": "bg-yellow-900/40 text-yellow-300 border-yellow-700/50",
  Conjuración: "bg-orange-900/40 text-orange-300 border-orange-700/50",
  "Maldición del olvido": "bg-gray-700/40 text-gray-300 border-gray-600/50",
  "Maldición confusoria": "bg-indigo-900/40 text-indigo-300 border-indigo-700/50",
  "Maldición explosiva": "bg-red-900/40 text-red-300 border-red-700/50",
  Escudo: "bg-emerald-900/40 text-emerald-300 border-emerald-700/50",
  "Encantamiento de transformación": "bg-pink-900/40 text-pink-300 border-pink-700/50",
};

export default function HechizosClient({ hechizos }: { hechizos: Hechizo[] }) {
  const [busqueda, setBusqueda] = useState("");
  const [filtroTipo, setFiltroTipo] = useState<string | null>(null);
  const [expandido, setExpandido] = useState<string | null>(null);

  const tiposUnicos = useMemo(
    () => Array.from(new Set(hechizos.map((h) => h.tipo))),
    [hechizos]
  );

  const hechizosFiltrados = useMemo(() => {
    return hechizos.filter((h) => {
      const coincideBusqueda = h.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase());
      const coincideTipo = filtroTipo ? h.tipo === filtroTipo : true;
      return coincideBusqueda && coincideTipo;
    });
  }, [hechizos, busqueda, filtroTipo]);

  function toggleExpandido(nombre: string) {
    setExpandido((prev) => (prev === nombre ? null : nombre));
  }

  return (
    <div>
      {/* Barra de búsqueda */}
      <div className="relative mb-5">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D3A625]/60 pointer-events-none">
          🔍
        </span>
        <input
          type="search"
          placeholder="Buscar hechizo…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full bg-[#2C1810]/70 border border-[#D3A625]/25 rounded-xl pl-9 pr-4 py-3 text-[#F5E6C8] placeholder-[#F5E6C8]/40 focus:outline-none focus:border-[#D3A625]/70 transition-colors text-sm"
        />
        {busqueda && (
          <button
            onClick={() => setBusqueda("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5E6C8]/40 hover:text-[#F5E6C8] transition-colors"
            aria-label="Limpiar búsqueda"
          >
            ✕
          </button>
        )}
      </div>

      {/* Filtros por tipo — scroll horizontal en mobile */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
        <button
          onClick={() => setFiltroTipo(null)}
          className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full border transition-all ${
            filtroTipo === null
              ? "bg-[#D3A625] text-[#2C1810] border-[#D3A625] font-semibold"
              : "bg-[#2C1810]/70 text-[#F5E6C8]/70 border-[#D3A625]/25 hover:border-[#D3A625]/60"
          }`}
        >
          Todos
        </button>
        {tiposUnicos.map((tipo) => (
          <button
            key={tipo}
            onClick={() => setFiltroTipo(filtroTipo === tipo ? null : tipo)}
            className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full border transition-all ${
              filtroTipo === tipo
                ? "bg-[#D3A625] text-[#2C1810] border-[#D3A625] font-semibold"
                : `${tipos[tipo] ?? "bg-gray-800 text-gray-300 border-gray-600"} hover:opacity-90`
            }`}
          >
            {tipo}
          </button>
        ))}
      </div>

      {/* Contador de resultados */}
      <p className="text-[#F5E6C8]/40 text-xs mb-4">
        {hechizosFiltrados.length === hechizos.length
          ? `${hechizos.length} hechizos`
          : `${hechizosFiltrados.length} de ${hechizos.length} hechizos`}
        {filtroTipo && (
          <button
            onClick={() => setFiltroTipo(null)}
            className="ml-2 text-[#D3A625]/70 hover:text-[#D3A625] underline underline-offset-2"
          >
            quitar filtro
          </button>
        )}
      </p>

      {/* Grid de hechizos */}
      {hechizosFiltrados.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hechizosFiltrados.map((h) => {
            const abierto = expandido === h.nombre;
            return (
              <button
                key={h.nombre}
                onClick={() => toggleExpandido(h.nombre)}
                className={`text-left w-full bg-[#2C1810]/70 border rounded-xl p-5 transition-all group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D3A625] ${
                  abierto
                    ? "border-[#D3A625]/70 bg-[#2C1810]"
                    : "border-[#D3A625]/25 hover:border-[#D3A625]/60 hover:bg-[#2C1810]"
                }`}
                aria-expanded={abierto}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{h.icon}</span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded border ${
                        tipos[h.tipo] ?? "bg-gray-800 text-gray-300 border-gray-600"
                      }`}
                    >
                      {h.tipo}
                    </span>
                    <span
                      className={`text-[#D3A625]/60 text-xs transition-transform duration-200 ${
                        abierto ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </div>
                </div>

                <h3
                  className={`font-bold text-xl font-serif italic mb-1 transition-colors ${
                    abierto
                      ? "text-[#F5E6C8]"
                      : "text-[#D3A625] group-hover:text-[#F5E6C8]"
                  }`}
                >
                  {h.nombre}
                </h3>

                {/* Descripción — visible solo cuando está expandido */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    abierto ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-[#F5E6C8]/70 text-sm leading-relaxed mb-3">
                    {h.descripcion}
                  </p>
                  <p className="text-[#D3A625]/50 text-xs">📖 {h.libro}</p>
                </div>

                {/* Preview corto cuando está cerrado */}
                {!abierto && (
                  <p className="text-[#F5E6C8]/40 text-xs line-clamp-2 mt-1">
                    {h.descripcion}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🪄</p>
          <p className="text-[#F5E6C8]/50">
            Ningún hechizo coincide con{" "}
            <span className="text-[#D3A625]/70">"{busqueda}"</span>
          </p>
          <button
            onClick={() => {
              setBusqueda("");
              setFiltroTipo(null);
            }}
            className="mt-4 text-sm text-[#D3A625]/70 hover:text-[#D3A625] underline underline-offset-2"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}
