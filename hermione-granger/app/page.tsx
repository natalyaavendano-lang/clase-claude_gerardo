import Link from "next/link";

const stats = [
  { label: "Notas", value: "O (Excepcional)", icon: "📜" },
  { label: "Casa", value: "Gryffindor", icon: "🦁" },
  { label: "Varita", value: "Vid & Pelo de Dragón", icon: "🪄" },
  { label: "Patronus", value: "Nutria", icon: "🦦" },
];

const quotes = [
  {
    text: "Es LeviOsa, no LeviosA.",
    context: "Harry Potter y la Piedra Filosofal",
  },
  {
    text: "Los libros y la inteligencia no son todo en la vida; también hay que tener amistad y valor.",
    context: "Harry Potter y la Piedra Filosofal",
  },
  {
    text: "Cuando tengas dudas, ve a la biblioteca.",
    context: "Harry Potter y la Cámara de los Secretos",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#740001]/80 to-[#1a0a00] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #D3A625 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-[#D3A625] tracking-[0.4em] text-sm mb-4 uppercase">
            Hogwarts · Gryffindor · 1991–1998
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-[#F5E6C8] mb-4 leading-tight"
            style={{ textShadow: "0 0 40px rgba(211,166,37,0.4)" }}>
            Hermione<br />
            <span className="text-[#D3A625]">Granger</span>
          </h1>
          <p className="text-[#F5E6C8]/80 text-lg md:text-xl mb-10 italic">
            &ldquo;La bruja más brillante de su generación&rdquo;
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/biografia"
              className="px-6 py-3 bg-[#D3A625] text-[#2C1810] font-bold rounded hover:bg-[#AE0001] hover:text-[#F5E6C8] transition-colors">
              Conocer su historia
            </Link>
            <Link href="/hechizos"
              className="px-6 py-3 border border-[#D3A625] text-[#D3A625] rounded hover:bg-[#D3A625]/10 transition-colors">
              Ver sus hechizos
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-4 py-16 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label}
            className="bg-[#2C1810]/80 border border-[#D3A625]/30 rounded-lg p-5 text-center hover:border-[#D3A625] transition-colors">
            <span className="text-3xl">{s.icon}</span>
            <p className="text-[#D3A625] text-xs tracking-widest mt-2 uppercase">{s.label}</p>
            <p className="text-[#F5E6C8] font-semibold mt-1 text-sm">{s.value}</p>
          </div>
        ))}
      </section>

      {/* Quotes */}
      <section className="bg-[#2C1810]/50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-[#D3A625] text-2xl font-bold mb-10 tracking-wide">
            Sus Palabras Inmortales
          </h2>
          <div className="space-y-6">
            {quotes.map((q, i) => (
              <blockquote key={i}
                className="border-l-4 border-[#D3A625] pl-6 py-2">
                <p className="text-[#F5E6C8] text-lg italic">&ldquo;{q.text}&rdquo;</p>
                <cite className="text-[#D3A625]/70 text-sm mt-2 block">— {q.context}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 px-4">
        <h2 className="text-3xl font-bold text-[#F5E6C8] mb-4">
          Explora el mundo de Hermione
        </h2>
        <p className="text-[#F5E6C8]/60 mb-8 max-w-xl mx-auto">
          Descubre su patronus, domina sus hechizos más poderosos y conoce la historia
          de la bruja que cambió el destino del mundo mágico.
        </p>
        <Link href="/patronus"
          className="px-8 py-3 bg-[#740001] border border-[#D3A625] text-[#D3A625] font-bold rounded hover:bg-[#D3A625] hover:text-[#2C1810] transition-colors">
          Descubrir el Patronus
        </Link>
      </section>
    </div>
  );
}
