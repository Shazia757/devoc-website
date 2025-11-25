export default function Footer() {
  return (
    <footer className="w-full py-8 border-t border-white/10 mt-20 bg-black">
      <div className="max-w-6xl mx-auto text-center text-gray-400">
        <p>© {new Date().getFullYear()} Devoc Community — Farook College</p>
        <p className="mt-2 text-sm">Develop. Grow. Evolve.</p>
      </div>
    </footer>
  );
}
