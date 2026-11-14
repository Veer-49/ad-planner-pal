import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { Header } from "./components/site/Header";
import { Footer } from "./components/site/Footer";
import { HomePage } from "./components/site/HomePage";
import { CTVPlanner } from "./components/site/CTVPlanner";
import { BudgetEstimator } from "./components/site/BudgetEstimator";
import { DOOHPlanner } from "./components/site/DOOHPlanner";
import { IPLPlanner } from "./components/site/IPLPlanner";
import { NewspaperPlanner } from "./components/site/NewspaperPlanner";
import { ProgrammaticPlanner } from "./components/site/ProgrammaticPlanner";
import { RadioPlanner } from "./components/site/RadioPlanner";
import { UpcomingToolExperience } from "./components/site/UpcomingToolExperience";
import { getTool } from "./lib/tools";
import "./styles.css";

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
  const [activeTool, setActiveTool] = useState<string>("");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "").split("?")[0];
      setActiveTool(hash);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  let content: React.ReactNode;
  if (!activeTool || activeTool === "home" || activeTool === "tools") {
    content = <HomePage />;
  } else if (TOOLS_MAP[activeTool]) {
    const ActiveComponent = TOOLS_MAP[activeTool];
    content = <ActiveComponent />;
  } else {
    const tool = getTool(activeTool);
    content = tool ? <UpcomingToolExperience tool={tool} /> : <HomePage />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <Header />
      <main className="flex-1">{content}</main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
