import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biografía — Hermione Granger",
};

const timeline = [
  {
    year: "1979",
    title: "Nacimiento",
    desc: "Hermione Jean Granger nace el 19 de septiembre de 1979 en el mundo de los muggles, hija de los dentistas Richard y Jean Granger.",
  },
  {
    year: "1991",
    title: "Carta de Hogwarts",
    desc: "A los 11 años recibe su carta de admisión a Hogwarts. Desde el primer día demuestra su capacidad extraordinaria memorizando libros de hechizos antes de iniciar el curso.",
  },
  {
    year: "1992",
    title: "La Cámara de los Secretos",
    desc: "Ayuda a descubrir el misterio de la Cámara de los Secretos. Aunque queda petrificada por el basilisco, su investigación previa resulta clave para salvar Hogwarts.",
  },
  {
    year: "1993",
    title: "El Giratiempo",
    desc: "Obtiene un Giratiempo del Ministerio de Magia para cursar todas las asignaturas posibles. Lo usa junto a Harry para salvar a Sirius Black y a Buckbeak.",
  },
  {
    year: "1994",
    title: "Fundadora de ELPAU",
    desc: "Crea la Liga por la Emancipación de los Magos Auxiliares (ELPAU), demostrando su compromiso con los derechos de todos los seres mágicos.",
  },
  {
    year: "1998",
    title: "La Batalla de Hogwarts",
    desc: "Lucha en la Batalla de Hogwarts y destruye la copa de Hufflepuff, uno de los Horrocruxes de Voldemort. Su valentía es fundamental para la victoria final.",
  },
  {
    year: "2000s",
    title: "Ministerio de Magia",
    desc: "Se convierte en una influyente funcionaria del Ministerio de Magia, trabajando por la igualdad y los derechos de todas las criaturas mágicas.",
  },
];

export default function Biografia() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <p className="text-[#D3A625] tracking-widest text-sm mb-2 uppercase">Historia de vida</p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-4">Biografía</h1>
        <p className="text-[#F5E6C8]/70 max-w-2xl mx-auto">
          Hija de muggles que se convirtió en la bruja más poderosa y brillante de su generación.
          Su historia es un testimonio de que la magia más grande es el conocimiento y la valentía.
        </p>
      </header>

      {/* Intro card */}
      <div className="bg-[#2C1810]/80 border border-[#D3A625]/30 rounded-xl p-8 mb-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-[#D3A625] text-xl font-bold mb-4">Datos personales</h2>
          <dl className="space-y-3 text-sm">
            {[
              ["Nombre completo", "Hermione Jean Granger"],
              ["Nacimiento", "19 de septiembre, 1979"],
              ["Especie", "Bruja (nacida de muggles)"],
              ["Casa", "Gryffindor"],
              ["Varita", "Vid, 10¾ pulgadas, pelo de dragón"],
              ["Patronus", "Nutria"],
              ["Mejor amigo", "Harry Potter y Ron Weasley"],
              ["Estado civil", "Casada con Ron Weasley"],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <dt className="text-[#D3A625]/70 w-36 shrink-0">{k}:</dt>
                <dd className="text-[#F5E6C8]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-[#D3A625] text-xl font-bold mb-4">Logros destacados</h2>
          <ul className="space-y-2 text-sm text-[#F5E6C8]/80">
            {[
              "Prefecta de Gryffindor (5° año)",
              "Jefa de Prefectos (7° año)",
              "Notas perfectas en todos los OWLs",
              "Única alumna en cursar todas las asignaturas a la vez",
              "Miembro de la Armada de Dumbledore",
              "Fundadora de ELPAU",
              "Ministra de Magia",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#D3A625] mt-0.5">✦</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Timeline */}
      <h2 className="text-[#D3A625] text-2xl font-bold mb-8 text-center">Línea del tiempo</h2>
      <div className="relative border-l-2 border-[#D3A625]/40 pl-8 space-y-10">
        {timeline.map((event) => (
          <div key={event.year} className="relative">
            <div className="absolute -left-[2.6rem] top-0 w-5 h-5 rounded-full bg-[#D3A625] border-4 border-[#1a0a00]" />
            <span className="text-[#D3A625] text-xs tracking-widest font-bold">{event.year}</span>
            <h3 className="text-[#F5E6C8] font-bold text-lg mt-1">{event.title}</h3>
            <p className="text-[#F5E6C8]/70 text-sm mt-1 leading-relaxed">{event.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
