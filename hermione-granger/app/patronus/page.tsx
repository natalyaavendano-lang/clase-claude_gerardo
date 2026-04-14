import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patronus — Hermione Granger",
};

const datos = [
  { icon: "🦦", label: "Forma", value: "Nutria" },
  { icon: "✨", label: "Color", value: "Plata luminosa" },
  { icon: "📖", label: "Primera aparición", value: "Prisionero de Azkaban" },
  { icon: "🔮", label: "Tipo", value: "Corporis (corpóreo)" },
];

const significados = [
  {
    titulo: "Inteligencia y curiosidad",
    desc: "Las nutrias son conocidas por su inteligencia excepcional, capacidad para resolver problemas y su curiosidad innata. Rasgos que definen perfectamente a Hermione.",
  },
  {
    titulo: "Lealtad y trabajo en equipo",
    desc: "Las nutrias viven en grupos familiares muy unidos. Se toman de las patas mientras duermen para no separarse. Hermione jamás abandonó a Harry y Ron.",
  },
  {
    titulo: "Adaptabilidad",
    desc: "Las nutrias se mueven con igual destreza en el agua y en tierra firme. Hermione puede adaptarse a cualquier situación: mundo muggle o mágico.",
  },
  {
    titulo: "Juego y alegría",
    desc: "Aunque la nutria parece una elección seria para alguien tan studioso, también refleja el lado juguetón y apasionado de Hermione cuando está con quienes ama.",
  },
];

export default function Patronus() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      {/* Header */}
      <header className="text-center mb-16">
        <p className="text-[#D3A625] tracking-widest text-sm mb-2 uppercase">Hechizo protector</p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-4">
          Expecto Patronum
        </h1>
        <p className="text-[#F5E6C8]/70 max-w-xl mx-auto">
          El Patronus es la manifestación mágica de los recuerdos más felices.
          El de Hermione revela mucho sobre su verdadera personalidad.
        </p>
      </header>

      {/* Main visual */}
      <div className="relative bg-gradient-to-br from-[#0d1b3e] to-[#1a0a00] border border-[#D3A625]/30 rounded-2xl p-10 mb-12 text-center overflow-hidden">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-radial from-blue-500/10 to-transparent pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <span className="text-[20rem] leading-none">🦦</span>
        </div>

        <div className="relative z-10">
          <div className="text-8xl mb-4">🦦</div>
          <h2 className="text-4xl font-bold text-[#D3A625] mb-2 font-serif italic">
            La Nutria
          </h2>
          <p className="text-[#F5E6C8]/60 text-sm tracking-widest mb-8">PATRONUS CORPÓREO DE HERMIONE GRANGER</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {datos.map((d) => (
              <div key={d.label}
                className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-2xl mb-1">{d.icon}</div>
                <div className="text-[#D3A625]/70 text-xs uppercase tracking-widest">{d.label}</div>
                <div className="text-[#F5E6C8] text-sm font-semibold mt-1">{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spell instructions */}
      <div className="bg-[#2C1810]/80 border border-[#D3A625]/30 rounded-xl p-8 mb-12">
        <h2 className="text-[#D3A625] text-xl font-bold mb-4 text-center">¿Cómo se conjura?</h2>
        <div className="space-y-4">
          <div className="flex gap-4 items-start">
            <span className="bg-[#D3A625] text-[#2C1810] w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0">1</span>
            <p className="text-[#F5E6C8]/80 text-sm">Concéntrate en tu recuerdo más feliz. Debe ser genuino y poderoso.</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="bg-[#D3A625] text-[#2C1810] w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0">2</span>
            <p className="text-[#F5E6C8]/80 text-sm">Sujeta tu varita firmemente apuntando hacia el Dementor.</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="bg-[#D3A625] text-[#2C1810] w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0">3</span>
            <p className="text-[#F5E6C8]/80 text-sm">
              Pronuncia el hechizo con fuerza y convicción:{" "}
              <span className="text-[#D3A625] font-bold font-serif italic text-lg">
                &ldquo;Expecto Patronum&rdquo;
              </span>
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="bg-[#D3A625] text-[#2C1810] w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0">4</span>
            <p className="text-[#F5E6C8]/80 text-sm">Si es corpóreo, el Patronus tomará la forma de un animal que te representa.</p>
          </div>
        </div>
      </div>

      {/* Meaning */}
      <h2 className="text-[#D3A625] text-2xl font-bold mb-6 text-center">
        ¿Qué revela la nutria sobre Hermione?
      </h2>
      <div className="grid md:grid-cols-2 gap-5">
        {significados.map((s) => (
          <div key={s.titulo}
            className="bg-[#2C1810]/60 border border-[#D3A625]/20 rounded-xl p-6 hover:border-[#D3A625]/50 transition-colors">
            <h3 className="text-[#D3A625] font-bold mb-2">{s.titulo}</h3>
            <p className="text-[#F5E6C8]/70 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Fun fact */}
      <div className="mt-10 bg-[#740001]/30 border border-[#740001] rounded-xl p-6 text-center">
        <p className="text-[#D3A625] font-bold mb-2">Dato curioso</p>
        <p className="text-[#F5E6C8]/80 text-sm">
          J.K. Rowling reveló que la nutria es también su animal favorito, lo que hace
          que el Patronus de Hermione sea especialmente cercano a la autora.
          No es una coincidencia: Hermione es considerada el alter ego literario de Rowling.
        </p>
      </div>
    </div>
  );
}
