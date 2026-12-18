import ActionButtons from "../../components/ActionButtons";

export default async function WorkoutDetails({ params }) {
  const { id } = await params;

  const res = await fetch(`https://api.abcz.workers.dev/api/fitlog/${id}`);
  const workout = await res.json();

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 py-10 text-white md:px-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <img
            src={workout.image}
            alt={workout.name}
            referrerPolicy="no-referrer"
            className="w-full rounded-lg object-cover"
          />
        </div>

        <div>
          <h1 className="mb-3 text-3xl font-bold uppercase md:text-4xl">
            {workout.name}
          </h1>
          <p className="mb-4 text-zinc-400">{workout.description}</p>

          <div className="mb-6 flex flex-wrap gap-2">
            {workout.muscleGroups.map((group) => (
              <span
                key={group}
                className="rounded-full border border-zinc-600 px-3 py-1 text-xs uppercase text-zinc-300"
              >
                {group}
              </span>
            ))}
          </div>

          <div className="mb-6 rounded-lg border border-zinc-800 bg-[#141414] p-4">
            <h2 className="mb-3 text-sm font-semibold tracking-widest text-[#ccff00]">
              KEY SPECS
            </h2>
            <div className="divide-y divide-zinc-800 text-sm">
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">EQUIPMENT</span>
                <span>{workout.equipment}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">DIFFICULTY</span>
                <span>{workout.difficulty}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">SETS</span>
                <span>{workout.sets}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">REPS</span>
                <span>{workout.reps}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">DURATION</span>
                <span>{workout.duration} min</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">CALORIES</span>
                <span>{workout.caloriesBurned} kcal</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">RATING</span>
                <span>{workout.rating}</span>
              </div>
            </div>
          </div>

          <h2 className="mb-3 text-sm font-semibold tracking-widest text-[#ccff00]">
            INSTRUCTIONS
          </h2>
          <ol className="mb-8 space-y-3">
            {workout.instructions.map((step, index) => (
              <li key={index} className="flex gap-3">
                <span className="font-bold text-[#ccff00]">{index + 1}</span>
                <span className="text-zinc-300">{step}</span>
              </li>
            ))}
          </ol>

          <ActionButtons workout={workout} />
        </div>
      </div>
    </main>
  );
}