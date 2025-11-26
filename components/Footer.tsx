export default function Footer() {
  return (
    <footer className="w-full py-10 border-t border-white/10 bg-[#020617]">
      <div className="max-w-6xl mx-auto text-center text-gray-500 space-y-2">
        <p className="text-sm tracking-wide">
          © {new Date().getFullYear()} Devoc Community — Farook College
        </p>
        <p className="text-xs opacity-70">Develop. Grow. Evolve.</p>
      </div>
    </footer>



  );
}
