import Hero from "./components/Hero";
import WorkoutCard from "./components/WorkoutCard";

export default async function Home() {
  const res = await fetch("https://api.abcz.workers.dev/api/fitlog");
  const workouts = await res.json();

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero />
      <section id="library" className="px-6 py-16 md:px-12">
        <h2 className="text-3xl font-bold">THE LIBRARY</h2>
        <p className="mb-8 text-zinc-400">
          Twelve lifts covering every major muscle group.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workouts.map((w) => (
            <WorkoutCard key={w.id} workout={w} />
          ))}
        </div>
      </section>
    </main>
  );
}