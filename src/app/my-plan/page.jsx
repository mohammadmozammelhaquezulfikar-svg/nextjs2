"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Flame, Star, Check, X } from "lucide-react";
import toast from "react-hot-toast";
import { usePlan } from "../context/PlanContext";

export default function MyPlanPage() {
  const {
    plan,
    saved,
    doneIds,
    removeFromPlan,
    removeFromSaved,
    markDone,
  } = usePlan();
  const [tab, setTab] = useState("plan");

  const list = tab === "plan" ? plan : saved;

  const handleRemove = (w) => {
    if (tab === "plan") {
      removeFromPlan(w.id);
    } else {
      removeFromSaved(w.id);
    }
    toast.success("Removed from list");
  };

  const handleDone = (w) => {
    markDone(w.id);
    toast.success("Marked as done");
  };

  const totalMinutes = plan.reduce((sum, w) => sum + w.duration, 0);
  const totalCalories = plan.reduce((sum, w) => sum + w.caloriesBurned, 0);

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 py-10 text-white md:px-12">
      <h1 className="text-4xl font-bold uppercase">My Plan</h1>
      <p className="mb-8 text-zinc-400">
        Cap of five lifts for today. Finish them, then load more.
      </p>

      <div className="mb-8 grid grid-cols-3 gap-4">
        <div className="rounded-lg border border-zinc-800 bg-[#141414] p-4">
          <p className="text-xs tracking-widest text-zinc-400">EXERCISES</p>
          <p className="text-3xl font-bold">{plan.length}</p>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-[#141414] p-4">
          <p className="text-xs tracking-widest text-zinc-400">MINUTES</p>
          <p className="text-3xl font-bold">{totalMinutes}</p>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-[#141414] p-4">
          <p className="text-xs tracking-widest text-zinc-400">CALORIES</p>
          <p className="text-3xl font-bold">{totalCalories}</p>
        </div>
      </div>

      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setTab("plan")}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            tab === "plan"
              ? "bg-[#ccff00] text-black"
              : "border border-zinc-600 text-white"
          }`}
        >
          Today&apos;s Plan ({plan.length})
        </button>
        <button
          onClick={() => setTab("saved")}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            tab === "saved"
              ? "bg-[#ccff00] text-black"
              : "border border-zinc-600 text-white"
          }`}
        >
          Saved ({saved.length})
        </button>
      </div>

      {list.length === 0 ? (
        <div className="rounded-lg border border-zinc-800 py-16 text-center">
          <h2 className="mb-2 text-2xl font-bold">NOTHING HERE YET</h2>
          <p className="mb-6 text-zinc-400">
            Browse the library and add a lift to get today moving.
          </p>
          <Link
            href="/"
            className="inline-block rounded-md bg-[#ccff00] px-6 py-3 font-semibold text-black"
          >
            Go to workouts
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((w) => (
            <div
              key={w.id}
              className="flex flex-col gap-4 rounded-lg border border-zinc-800 bg-[#141414] p-4 sm:flex-row sm:items-center"
            >
              <img
                src={w.image}
                alt={w.name}
                referrerPolicy="no-referrer"
                className="h-24 w-full rounded-md object-cover sm:w-32"
              />

              <div className="flex-1">
                <h3 className="text-lg font-bold uppercase">{w.name}</h3>
                <p className="mb-2 text-sm text-zinc-400">{w.equipment}</p>
                <div className="flex items-center gap-4 text-sm text-zinc-300">
                  <span className="flex items-center gap-1">
                    <Clock size={16} /> {w.duration} min
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame size={16} /> {w.caloriesBurned} kcal
                  </span>
                  <span className="flex items-center gap-1">
                    <Star size={16} /> {w.rating}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/workout/${w.id}`}
                  className="rounded-md border border-white px-4 py-2 text-center text-sm font-semibold"
                >
                  View Details
                </Link>

                {tab === "plan" && (
                  <button
                    onClick={() => handleDone(w)}
                    disabled={doneIds.includes(w.id)}
                    className="inline-flex items-center gap-1 rounded-md bg-[#ccff00] px-4 py-2 text-sm font-semibold text-black disabled:opacity-50"
                  >
                    <Check size={16} />
                    {doneIds.includes(w.id) ? "Done" : "Mark as Done"}
                  </button>
                )}

                <button
                  onClick={() => handleRemove(w)}
                  className="rounded-md border border-zinc-600 p-2"
                  aria-label="Remove"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}