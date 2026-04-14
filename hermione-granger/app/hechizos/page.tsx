import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hechizos — Hermione Granger",
};

const hechizos = [
  {
    nombre: "Alohomora",
    tipo: "Encantamiento",
    descripcion: "Abre cerraduras. Uno de los primeros hechizos que Hermione domina y usa para acceder a zonas restringidas de Hogwarts.",
    libro: "Piedra Filosofal",
    icon: "🔓",
  },
  {
    nombre: "Wingardium Leviosa",
    tipo: "Encantamiento",
    descripcion: "Hace levitar objetos. Famosa por corregir la pronunciación de Ron: 'Es LeviOsa, no LeviosA'.",
    libro: "Piedra Filosofal",
    icon: "🪶",
  },
  {
    nombre: "Expelliarmus",
    tipo: "Encantamiento defensivo",
    descripcion: "Desarma al oponente. Hermione lo usa con gran eficacia y lo enseña en la Armada de Dumbledore.",
    libro: "Cámara de los Secretos",
    icon: "⚡",
  },
  {
    nombre: "Avis",
    tipo: "Conjuración",
    descripcion: "Conjura una bandada de pájaros. Hermione lo usa en Los Hurones para lanzar pájaros a Ron.",
    libro: "Príncipe Mestizo",
    icon: "🐦",
  },
  {
    nombre: "Obliviate",
    tipo: "Maldición del olvido",
    descripcion: "Borra o modifica memorias. Hermione lo usa en sus propios padres para protegerlos de Voldemort.",
    libro: "Reliquias de la Muerte",
    icon: "🌫️",
  },
  {
    nombre: "Confundus",
    tipo: "Maldición confusoria",
    descripcion: "Confunde y desorienta al objetivo. Hermione lo aplica al árbitro de Quidditch para ayudar a Oliver Wood.",
    libro: "Prisionero de Azkaban",
    icon: "💫",
  },
  {
    nombre: "Reparo",
    tipo: "Encantamiento de reparación",
    descripcion: "Repara objetos dañados. Hermione lo domina a la perfección para restaurar desde libros hasta vasos rotos.",
    libro: "Piedra Filosofal",
    icon: "🔧",
  },
  {
    nombre: "Expecto Patronum",
    tipo: "Encantamiento protector",
    descripcion: "Invoca un Patronus corpóreo. El de Hermione tiene la forma de una nutria plateada.",
    libro: "Prisionero de Azkaban",
    icon: "🦦",
  },
  {
    nombre: "Lumos",
    tipo: "Encantamiento de luz",
    descripcion: "Ilumina la punta de la varita. Hermione lo usa constantemente durante las aventuras nocturnas.",
    libro: "Cámara de los Secretos",
    icon: "✨",
  },
  {
    nombre: "Reducto",
    tipo: "Maldición explosiva",
    descripcion: "Destruye objetos sólidos. Hermione lo usa para destruir repisas y objetos en situaciones críticas.",
    libro: "Orden del Fénix",
    icon: "💥",
  },
  {
    nombre: "Protego",
    tipo: "Escudo",
    descripcion: "Crea un escudo mágico que desvía hechizos y maldiciones. Fundamental en los enfrentamientos contra los Mortífagos.",
    libro: "Orden del Fénix",
    icon: "🛡️",
  },
  {
    nombre: "Crinus Muto",
    tipo: "Encantamiento de transformación",
    descripcion: "Cambia el color y textura del cabello. Un hechizo de transformación que Hermione domina con facilidad.",
    libro: "Reliquias de la Muerte",
    icon: "💇",
  },
];

const tipos: Record<string, string> = {
  "Encantamiento": "bg-blue-900/40 text-blue-300 border-blue-700/50",
  "Encantamiento defensivo": "bg-green-900/40 text-green-300 border-green-700/50",
  "Encantamiento de reparación": "bg-teal-900/40 text-teal-300 border-teal-700/50",
  "Encantamiento protector": "bg-purple-900/40 text-purple-300 border-purple-700/50",
  "Encantamiento de luz": "bg-yellow-900/40 text-yellow-300 border-yellow-700/50",
  "Conjuración": "bg-orange-900/40 text-orange-300 border-orange-700/50",
  "Maldición del olvido": "bg-gray-700/40 text-gray-300 border-gray-600/50",
  "Maldición confusoria": "bg-indigo-900/40 text-indigo-300 border-indigo-700/50",
  "Maldición explosiva": "bg-red-900/40 text-red-300 border-red-700/50",
  "Escudo": "bg-emerald-900/40 text-emerald-300 border-emerald-700/50",
  "Encantamiento de transformación": "bg-pink-900/40 text-pink-300 border-pink-700/50",
};

export default function Hechizos() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <header className="text-center mb-14">
        <p className="text-[#D3A625] tracking-widest text-sm mb-2 uppercase">Conocimiento mágico</p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-4">
          El Grimorio de Hermione
        </h1>
        <p className="text-[#F5E6C8]/70 max-w-2xl mx-auto">
          Hermione dominó cientos de hechizos con una precisión impecable. Aquí están
          algunos de los encantamientos y maldiciones que la hicieron legendaria.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {hechizos.map((h) => (
          <div key={h.nombre}
            className="bg-[#2C1810]/70 border border-[#D3A625]/25 rounded-xl p-5 hover:border-[#D3A625]/60 hover:bg-[#2C1810] transition-all group">
            <div className="flex items-start justify-between mb-3">
              <span className="text-3xl">{h.icon}</span>
              <span className={`text-xs px-2 py-0.5 rounded border ${tipos[h.tipo] ?? "bg-gray-800 text-gray-300 border-gray-600"}`}>
                {h.tipo}
              </span>
            </div>
            <h3 className="text-[#D3A625] font-bold text-xl font-serif italic mb-1 group-hover:text-[#F5E6C8] transition-colors">
              {h.nombre}
            </h3>
            <p className="text-[#F5E6C8]/70 text-sm leading-relaxed mb-3">{h.descripcion}</p>
            <p className="text-[#D3A625]/50 text-xs">📖 {h.libro}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
