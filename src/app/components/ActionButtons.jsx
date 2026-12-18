"use client";

import { Plus, Bookmark } from "lucide-react";
import toast from "react-hot-toast";
import { usePlan } from "../context/PlanContext";

export default function ActionButtons({ workout }) {
  const { plan, saved, addToPlan, addToSaved } = usePlan();

  const handleAddToPlan = () => {
    if (plan.some((item) => item.id === workout.id)) {
      toast.error("Already in today's plan");
      return;
    }
    addToPlan(workout);
    toast.success("Added to today's plan");
  };

  const handleSave = () => {
    if (saved.some((item) => item.id === workout.id)) {
      toast.error("Already saved");
      return;
    }
    addToSaved(workout);
    toast.success("Saved for later");
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={handleAddToPlan}
        className="inline-flex items-center gap-2 rounded-md bg-[#ccff00] px-6 py-3 font-semibold text-black"
      >
        <Plus size={18} />
        Add to today&apos;s plan
      </button>
      <button
        onClick={handleSave}
        className="inline-flex items-center gap-2 rounded-md border border-white px-6 py-3 font-semibold"
      >
        <Bookmark size={18} />
        Save for later
      </button>
    </div>
  );
}