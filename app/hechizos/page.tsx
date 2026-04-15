import type { Metadata } from "next";
import HechizosClient from "@/components/HechizosClient";

export const metadata: Metadata = {
  title: "Hechizos — Hermione Granger",
};

const hechizos = [
  {
    nombre: "Alohomora",
    tipo: "Encantamiento",
    descripcion:
      "Abre cerraduras. Uno de los primeros hechizos que Hermione domina y usa para acceder a zonas restringidas de Hogwarts.",
    libro: "Piedra Filosofal",
    icon: "🔓",
  },
  {
    nombre: "Wingardium Leviosa",
    tipo: "Encantamiento",
    descripcion:
      "Hace levitar objetos. Famosa por corregir la pronunciación de Ron: 'Es LeviOsa, no LeviosA'.",
    libro: "Piedra Filosofal",
    icon: "🪶",
  },
  {
    nombre: "Expelliarmus",
    tipo: "Encantamiento defensivo",
    descripcion:
      "Desarma al oponente. Hermione lo usa con gran eficacia y lo enseña en la Armada de Dumbledore.",
    libro: "Cámara de los Secretos",
    icon: "⚡",
  },
  {
    nombre: "Avis",
    tipo: "Conjuración",
    descripcion:
      "Conjura una bandada de pájaros. Hermione lo usa en Los Hurones para lanzar pájaros a Ron.",
    libro: "Príncipe Mestizo",
    icon: "🐦",
  },
  {
    nombre: "Obliviate",
    tipo: "Maldición del olvido",
    descripcion:
      "Borra o modifica memorias. Hermione lo usa en sus propios padres para protegerlos de Voldemort.",
    libro: "Reliquias de la Muerte",
    icon: "🌫️",
  },
  {
    nombre: "Confundus",
    tipo: "Maldición confusoria",
    descripcion:
      "Confunde y desorienta al objetivo. Hermione lo aplica al árbitro de Quidditch para ayudar a Oliver Wood.",
    libro: "Prisionero de Azkaban",
    icon: "💫",
  },
  {
    nombre: "Reparo",
    tipo: "Encantamiento de reparación",
    descripcion:
      "Repara objetos dañados. Hermione lo domina a la perfección para restaurar desde libros hasta vasos rotos.",
    libro: "Piedra Filosofal",
    icon: "🔧",
  },
  {
    nombre: "Expecto Patronum",
    tipo: "Encantamiento protector",
    descripcion:
      "Invoca un Patronus corpóreo. El de Hermione tiene la forma de una nutria plateada.",
    libro: "Prisionero de Azkaban",
    icon: "🦦",
  },
  {
    nombre: "Lumos",
    tipo: "Encantamiento de luz",
    descripcion:
      "Ilumina la punta de la varita. Hermione lo usa constantemente durante las aventuras nocturnas.",
    libro: "Cámara de los Secretos",
    icon: "✨",
  },
  {
    nombre: "Reducto",
    tipo: "Maldición explosiva",
    descripcion:
      "Destruye objetos sólidos. Hermione lo usa para destruir repisas y objetos en situaciones críticas.",
    libro: "Orden del Fénix",
    icon: "💥",
  },
  {
    nombre: "Protego",
    tipo: "Escudo",
    descripcion:
      "Crea un escudo mágico que desvía hechizos y maldiciones. Fundamental en los enfrentamientos contra los Mortífagos.",
    libro: "Orden del Fénix",
    icon: "🛡️",
  },
  {
    nombre: "Crinus Muto",
    tipo: "Encantamiento de transformación",
    descripcion:
      "Cambia el color y textura del cabello. Un hechizo de transformación que Hermione domina con facilidad.",
    libro: "Reliquias de la Muerte",
    icon: "💇",
  },
];

export default function Hechizos() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <header className="text-center mb-14">
        <p className="text-[#D3A625] tracking-widest text-sm mb-2 uppercase">
          Conocimiento mágico
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-4">
          El Grimorio de Hermione
        </h1>
        <p className="text-[#F5E6C8]/70 max-w-2xl mx-auto">
          Hermione dominó cientos de hechizos con una precisión impecable. Aquí
          están algunos de los encantamientos y maldiciones que la hicieron
          legendaria.
        </p>
      </header>

      <HechizosClient hechizos={hechizos} />
    </div>
  );
}
