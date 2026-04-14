export default function Footer() {
  return (
    <footer className="bg-[#2C1810] border-t border-[#D3A625]/30 mt-16 py-8 text-center">
      <p className="text-[#D3A625] text-sm tracking-widest mb-1">
        ✦ Wingardium Leviosa ✦
      </p>
      <p className="text-[#F5E6C8]/50 text-xs">
        &copy; {new Date().getFullYear()} Hermione Granger Fan Page — Hogwarts School of Witchcraft & Wizardry
      </p>
    </footer>
  );
}
