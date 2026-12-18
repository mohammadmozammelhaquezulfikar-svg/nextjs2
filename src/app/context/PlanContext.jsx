"use client";

import { createContext, useContext, useState } from "react";

const PlanContext = createContext();

export function PlanProvider({ children }) {
  const [plan, setPlan] = useState([]);
  const [saved, setSaved] = useState([]);
  const [doneIds, setDoneIds] = useState([]);

  const addToPlan = (workout) => {
    setPlan((prev) => [...prev, workout]);
  };

  const addToSaved = (workout) => {
    setSaved((prev) => [...prev, workout]);
  };

  const removeFromPlan = (id) => {
    setPlan((prev) => prev.filter((w) => w.id !== id));
    setDoneIds((prev) => prev.filter((doneId) => doneId !== id));
  };

  const removeFromSaved = (id) => {
    setSaved((prev) => prev.filter((w) => w.id !== id));
  };

  const markDone = (id) => {
    setDoneIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <PlanContext.Provider
      value={{
        plan,
        saved,
        doneIds,
        addToPlan,
        addToSaved,
        removeFromPlan,
        removeFromSaved,
        markDone,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  return useContext(PlanContext);
}