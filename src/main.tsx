import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { Header } from "./components/site/Header";
import { Footer } from "./components/site/Footer";
import { CTVPlanner } from "./components/site/CTVPlanner";
import { BudgetEstimator } from "./components/site/BudgetEstimator";
import { DOOHPlanner } from "./components/site/DOOHPlanner";
import { IPLPlanner } from "./components/site/IPLPlanner";
import { NewspaperPlanner } from "./components/site/NewspaperPlanner";
import { ProgrammaticPlanner } from "./components/site/ProgrammaticPlanner";
import { RadioPlanner } from "./components/site/RadioPlanner";
import "./styles.css";

// Helper map of tools
const TOOLS_MAP: Record<string, React.ComponentType> = {
  "ctv-planner": CTVPlanner,
  "budget-estimator": BudgetEstimator,
  "dooh-planner": DOOHPlanner,
  "ipl-budget-estimator": IPLPlanner,
  "newspaper-planner": NewspaperPlanner,
  "programmatic-planner": ProgrammaticPlanner,
  "radio-planner": RadioPlanner,
};

function App() {
  const [activeTool, setActiveTool] = useState<string>("budget-estimator");

  // Allow switching via hash e.g. #ctv, #budget
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (TOOLS_MAP[hash]) setActiveTool(hash);
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const ActiveComponent = TOOLS_MAP[activeTool];

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <Header />
      <main className="flex-1">
        <ActiveComponent />
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
