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
import { TVPlanner } from "./components/site/TVPlanner";
import { UpcomingToolExperience } from "./components/site/UpcomingToolExperience";
import "./styles.css";

// Wrappers for the upcoming tools
function InfluencerTool() {
  return <UpcomingToolExperience kind="influencer" />;
}

function MashInsights() {
  return <UpcomingToolExperience kind="insights" />;
}

function CompetitionBenchmarking() {
  return <UpcomingToolExperience kind="benchmarking" />;
}

const TOOLS_MAP: Record<string, React.ComponentType> = {
  // 7 Core Planners
  "ctv-planner": CTVPlanner,
  "budget-estimator": BudgetEstimator,
  "dooh-planner": DOOHPlanner,
  "ipl-budget-estimator": IPLPlanner,
  "newspaper-planner": NewspaperPlanner,
  "programmatic-planner": ProgrammaticPlanner,
  "radio-planner": RadioPlanner,

  // 3 Upcoming Experience Tools (with form & brief)
  "influencer-planner": InfluencerTool,
  "mash-insights": MashInsights,
  "competition-benchmarking": CompetitionBenchmarking,

  // TV Planner
  "tv-planner": TVPlanner,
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

  // If on homepage or tool slug doesn't exist, render HomePage
  const ActiveComponent = TOOLS_MAP[activeTool];

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <Header activeTool={activeTool} />
      <main className="flex-1">
        {ActiveComponent ? <ActiveComponent /> : <HomePage />}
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
