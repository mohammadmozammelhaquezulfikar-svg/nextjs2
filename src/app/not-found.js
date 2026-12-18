import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#0a0a0a] px-6 text-center text-white">
      <h1 className="text-7xl font-bold text-[#ccff00]">404</h1>
      <h2 className="text-2xl font-bold uppercase">Page not found</h2>
      <p className="text-zinc-400">
        This lift doesn&apos;t exist. Let&apos;s get you back to training.
      </p>
      <Link
        href="/"
        className="rounded-md bg-[#ccff00] px-6 py-3 font-semibold text-black"
      >
        Go to workouts
      </Link>
    </main>
  );
}