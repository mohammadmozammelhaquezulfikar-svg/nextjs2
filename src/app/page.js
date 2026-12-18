import Hero from "./components/Hero";
import WorkoutLibrary from "./components/WorkoutLibrary";

export default async function Home() {
  const res = await fetch("https://api.abcz.workers.dev/api/fitlog");
  const workouts = await res.json();

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero />
      <WorkoutLibrary workouts={workouts} />
    </main>
  );
}