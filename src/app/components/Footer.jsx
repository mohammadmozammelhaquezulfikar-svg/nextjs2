import Image from "next/image";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 border-t border-zinc-800 bg-[#0a0a0a] px-6 py-6 text-sm text-zinc-400 md:flex-row md:px-12">
      <div className="flex items-center gap-2 text-white">
        <Image src="/logo.png" alt="FitLog logo" width={28} height={28} />
        <span className="text-lg font-bold">FITLOG</span>
      </div>
      <p>© 2026 FitLog — Workout Library. Train hard, log honest.</p>
    </footer>
  );
}