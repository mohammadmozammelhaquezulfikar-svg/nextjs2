export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#0a0a0a] text-white">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-700 border-t-[#ccff00]" />
      <p className="text-zinc-400">Loading workouts…</p>
    </div>
  );
}