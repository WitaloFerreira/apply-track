const AUTHOR = "Witalo Ferreira";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 px-4 py-4 text-center font-mono text-xs text-secondary">
      <p>
        © {new Date().getFullYear()} {AUTHOR}. Todos os direitos reservados.
      </p>
      <p className="mt-1 opacity-60">ApplyTrack · </p>
    </footer>
  );
}
