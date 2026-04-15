import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Hermione Granger — La Bruja Más Brillante de su Generación",
  description:
    "Todo sobre Hermione Granger, la estudiante más talentosa de Hogwarts y heroína de la saga de Harry Potter.",
  openGraph: {
    title: "Hermione Granger",
    description: "La bruja más brillante de su generación",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
