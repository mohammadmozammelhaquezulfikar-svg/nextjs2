"use client";

import { createContext, useContext, useState } from "react";

const PlanContext = createContext();

export function PlanProvider({ children }) {
  const [plan, setPlan] = useState([]);
  const [saved, setSaved] = useState([]);

  const addToPlan = (workout) => {
    setPlan((prev) => [...prev, workout]);
  };

  const addToSaved = (workout) => {
    setSaved((prev) => [...prev, workout]);
  };

  return (
    <PlanContext.Provider value={{ plan, saved, addToPlan, addToSaved }}>
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  return useContext(PlanContext);
}