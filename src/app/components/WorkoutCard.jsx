import Link from "next/link";
import { Clock, Flame, Star } from "lucide-react";

export default function WorkoutCard({ workout }) {
  return (
    <Link
      href={`/workout/${workout.id}`}
      className="block overflow-hidden rounded-lg border border-zinc-800 bg-[#141414] transition hover:border-[#ccff00]"
    >
      <img
        src={workout.image}
        alt={workout.name}
        referrerPolicy="no-referrer"
        className="aspect-[4/3] w-full object-cover"
      />

      <div className="p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {workout.muscleGroups.map((group) => (
            <span
              key={group}
              className="rounded-full border border-zinc-600 px-2 py-0.5 text-xs uppercase text-zinc-300"
            >
              {group}
            </span>
          ))}
        </div>

        <h3 className="text-lg font-bold uppercase">{workout.name}</h3>
        <p className="mb-4 text-sm text-zinc-400">{workout.equipment}</p>

        <div className="flex items-center gap-4 text-sm text-zinc-300">
          <span className="flex items-center gap-1">
            <Clock size={16} /> {workout.duration} min
          </span>
          <span className="flex items-center gap-1">
            <Flame size={16} /> {workout.caloriesBurned} kcal
          </span>
          <span className="flex items-center gap-1">
            <Star size={16} /> {workout.rating}
          </span>
        </div>
      </div>
    </Link>
  );
}